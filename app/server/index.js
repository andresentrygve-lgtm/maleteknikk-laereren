// Måleteknikk-læreren – server. Start: npm start
import "./env.js";
import express from "express";
import crypto from "node:crypto";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { getDb, save, uid } from "./store.js";
import { loadKnowledge, ROOT } from "./knowledge.js";
import { loadFigures } from "./figurer.js";
import { versionInfo, localVersion } from "./versjon.js";
import * as claude from "./claude.js";
import { BANK_TASKS, EXAMS } from "./tasks/bank.js";
import { generate, generateExam } from "./tasks/generators.js";
import { cardsWithState, rateCard, progress, plan, markPlan, dueRepetitions, TEMA, todayStr } from "./learning.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(here, "..", "public");
const NODE_MODULES = path.join(here, "..", "node_modules");
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "30mb" }));

// ---------- statiske filer ----------
app.use(express.static(PUBLIC, { extensions: ["html"] }));
app.use("/vendor/katex", express.static(path.join(NODE_MODULES, "katex", "dist")));
app.get("/vendor/marked.js", (req, res) => res.sendFile(path.join(NODE_MODULES, "marked", "lib", "marked.esm.js")));
app.get("/vendor/purify.js", (req, res) => res.sendFile(path.join(NODE_MODULES, "dompurify", "dist", "purify.es.mjs")));

// ---------- valgfritt passord ----------
const PASSWORD = process.env.APP_PASSWORD || "";
const SECRET = crypto.createHash("sha256").update("maleteknikk:" + PASSWORD).digest("hex");
const token = () => crypto.createHmac("sha256", SECRET).update("ok").digest("hex");
function authed(req) {
  if (!PASSWORD) return true;
  const m = (req.headers.cookie || "").match(/(?:^|;\s*)mt_auth=([a-f0-9]+)/);
  return m && crypto.timingSafeEqual(Buffer.from(m[1].padEnd(64, "0").slice(0, 64)), Buffer.from(token()));
}
app.post("/api/login", (req, res) => {
  const ok = PASSWORD && typeof req.body?.password === "string" &&
    crypto.timingSafeEqual(crypto.createHash("sha256").update(req.body.password).digest(), crypto.createHash("sha256").update(PASSWORD).digest());
  if (!ok) return res.status(401).json({ error: "Feil passord" });
  res.setHeader("Set-Cookie", `mt_auth=${token()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 90}`);
  res.json({ ok: true });
});
app.use("/api", (req, res, next) => (authed(req) ? next() : res.status(401).json({ error: "login" })));

const wrap = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (e) {
    console.error(e);
    const msg = e instanceof claude.UserError ? e.message : apiErrorText(e);
    if (!res.headersSent) res.status(500).json({ error: msg });
  }
};
function apiErrorText(e) {
  const s = e?.status;
  if (s === 401) return keyLooksWrong()
    ? "API-nøkkelen i .env er ikke en Anthropic-nøkkel (den skal starte med sk-ant-). Lag en på platform.claude.com → API Keys."
    : "API-nøkkelen ble avvist. Sjekk ANTHROPIC_API_KEY i .env, eller lag en ny på platform.claude.com → API Keys.";
  if (s === 429) return "For mange forespørsler akkurat nå. Vent litt og prøv igjen.";
  if (s === 529 || s === 503) return "Claude er overbelastet akkurat nå. Prøv igjen om litt.";
  if (s === 400 && /credit|billing/i.test(e.message)) return "Kontoen mangler kreditt. Fyll på i Console.";
  if (s === 404) return "Fant ikke modellen. Sjekk CLAUDE_MODEL i .env.";
  return "Noe gikk galt: " + (e?.message || e);
}

// ---------- status ----------
app.get("/api/status", (req, res) => {
  const db = getDb();
  res.json({
    mock: claude.isMock(),
    model: process.env.CLAUDE_MODEL || "claude-sonnet-5-6",
    estimates: claude.estimates(),
    usage: db.usage,
    settings: db.settings,
    knowledgeFiles: loadKnowledge().files,
    tema: TEMA,
    passwordProtected: !!PASSWORD,
    nokPerUsd: claude.prices().nok,
  });
});

app.post("/api/settings", (req, res) => {
  const db = getDb();
  const { alpha, examDate, navn } = req.body || {};
  if (["3.8", "3.85", "3.91"].includes(alpha)) db.settings.alpha = alpha;
  if (typeof navn === "string") db.settings.navn = navn.replace(/[^\p{L}\p{M} '.-]/gu, "").trim().slice(0, 40);
  if (/^\d{4}-\d{2}-\d{2}$/.test(examDate || "")) db.settings.examDate = examDate;
  save();
  res.json(db.settings);
});

// Anthropic-nøkler starter med sk-ant- (fanger opp nøkler fra andre tjenester)
function keyLooksWrong() {
  const k = (process.env.ANTHROPIC_API_KEY || "").trim();
  return k !== "" && !k.startsWith("sk-ant-");
}

// ---------- oppgaver ----------
function findTask(id) {
  return BANK_TASKS.find((t) => t.id === id) || getDb().generated[id] || null;
}
const summary = (t) => ({ id: t.id, kilde: t.kilde, type: t.type, tittel: t.tittel, tema: t.tema, examId: t.examId, gen: t.gen, antall: t.deler.length, maks: t.deler.reduce((s, d) => s + d.maks, 0) });

app.get("/api/tasks", (req, res) => {
  const db = getDb();
  const best = {};
  for (const a of db.attempts) {
    const pct = Math.round((a.poeng / a.maks) * 100);
    best[a.taskId] = Math.max(best[a.taskId] ?? 0, pct);
  }
  res.json({
    exams: EXAMS.map((e) => ({ id: e.id, tittel: e.tittel, oppgaver: e.oppgaver.map(summary) })),
    generated: Object.values(db.generated).sort((a, b) => (b.created || "").localeCompare(a.created || "")).slice(0, 30).map(summary),
    best,
  });
});

app.get("/api/tasks/:id", (req, res) => {
  const t = findTask(req.params.id);
  if (!t) return res.status(404).json({ error: "Fant ikke oppgaven" });
  res.json(t);
});

app.post("/api/tasks/generate", (req, res) => {
  const db = getDb();
  const { kind, seed } = req.body || {};
  const alpha = Number(db.settings.alpha) / 1000;
  let task;
  try { task = generate(kind, seed, { alpha }); } catch (e) { return res.status(400).json({ error: e.message }); }
  task.created = new Date().toISOString();
  db.generated[task.id] = task;
  save();
  res.json(task);
});

// ---------- les håndskrift ----------
app.post("/api/read", wrap(async (req, res) => {
  const { images, taskId, delIds } = req.body || {};
  if (!Array.isArray(images) || !images.length) return res.status(400).json({ error: "Ingen bilder" });
  if (images.length > 6) return res.status(400).json({ error: "Maks 6 sider om gangen" });
  let context = "";
  let deler = null;
  const task = taskId && findTask(taskId);
  if (task) {
    deler = task.deler.filter((d) => !delIds?.length || delIds.includes(d.id));
    context = `${task.tittel}\n${(task.intro || "").slice(0, 1500)}\n${deler.map((d) => `${d.id}) ${d.tekst}`).join("\n")}`;
  }
  const out = await claude.transcribe({ images, context, parts: deler });
  res.json({ transcription: out.data, cost: out.cost });
}));

// ---------- rett besvarelse ----------
app.post("/api/grade", wrap(async (req, res) => {
  const db = getDb();
  const { taskId, delIds, answerText, sketches, examSessionId, question } = req.body || {};
  if (!answerText?.trim()) return res.status(400).json({ error: "Tom besvarelse" });
  let task = taskId && findTask(taskId);
  if (!task) {
    // Fri oppgave (skrevet inn av brukeren)
    task = { id: "fri", kilde: "Egen oppgave", tittel: "Egen oppgave", deler: [{ id: "a", tekst: question || "(ingen oppgavetekst – vurder om regningen og forklaringen er riktig)", maks: 10, tema: null }] };
  }
  const parts = task.deler.filter((d) => !delIds?.length || delIds.includes(d.id));
  const out = await claude.grade({ task, parts, answerText, sketches, alpha: db.settings.alpha.replace(".", ",") });
  const g = out.data;
  // Bruk våre maks-poeng og tema per del (Claude kan runde av)
  const deler = parts.map((p) => {
    const gd = g.deler.find((x) => x.id === p.id) || { poeng: 0, status: "mangler" };
    return { id: p.id, tema: p.tema, maks: p.maks, poeng: Math.max(0, Math.min(p.maks, Number(gd.poeng) || 0)), status: gd.status };
  });
  const poeng = deler.reduce((s, d) => s + d.poeng, 0);
  const maks = deler.reduce((s, d) => s + d.maks, 0);
  const attempt = {
    id: uid("a_"), date: new Date().toISOString(), taskId: task.id, gen: task.gen || null, tittel: task.tittel, kilde: task.kilde,
    tema: task.tema || [], delIds: parts.map((p) => p.id), deler, poeng, maks,
    answerText, sketches, grading: g, cost: out.cost, examSessionId: examSessionId || null,
  };
  if (task.id !== "fri") { db.attempts.push(attempt); save(); }
  res.json({ attempt, grading: g, cost: out.cost });
}));

app.get("/api/attempts", (req, res) => {
  const db = getDb();
  let list = db.attempts;
  if (req.query.taskId) list = list.filter((a) => a.taskId === req.query.taskId);
  res.json(list.slice(-50).reverse().map(({ answerText, grading, ...rest }) => ({ ...rest, oppsummering: grading?.oppsummering })));
});
app.get("/api/attempts/:id", (req, res) => {
  const a = getDb().attempts.find((x) => x.id === req.params.id);
  a ? res.json(a) : res.status(404).json({ error: "Fant ikke" });
});

// ---------- lærer-chat (Server-Sent Events) ----------
app.get("/api/chats", (req, res) => {
  res.json(getDb().chats.map(({ messages, ...c }) => ({ ...c, antall: messages.length })).sort((a, b) => b.updated.localeCompare(a.updated)));
});
app.get("/api/chats/:id", (req, res) => {
  const c = getDb().chats.find((x) => x.id === req.params.id);
  c ? res.json(c) : res.status(404).json({ error: "Fant ikke" });
});
app.delete("/api/chats/:id", (req, res) => {
  const db = getDb();
  db.chats = db.chats.filter((x) => x.id !== req.params.id);
  save();
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  const db = getDb();
  const { chatId, message, context } = req.body || {};
  if (!message?.trim()) return res.status(400).json({ error: "Tom melding" });
  let chat = chatId && db.chats.find((c) => c.id === chatId);
  if (!chat) {
    chat = { id: uid("c_"), title: message.slice(0, 60), created: new Date().toISOString(), updated: "", messages: [] };
    db.chats.push(chat);
  }
  const userContent = context ? `${context}\n\n---\n\n${message}` : message;
  chat.messages.push({ role: "user", content: userContent, shown: message });
  chat.updated = new Date().toISOString();
  save();

  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();
  const send = (ev, data) => res.write(`event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`);
  send("start", { chatId: chat.id });
  let text = "";
  try {
    // Send bare de siste 20 meldingene for å holde kostnaden nede
    const history = chat.messages.slice(-20).map((m) => ({ role: m.role, content: m.content }));
    if (history[0]?.role !== "user") history.shift();
    const { cost } = await claude.chatStream({
      messages: history,
      onThinking: () => send("thinking", {}),
      onText: (d) => { text += d; send("text", { d }); },
    });
    chat.messages.push({ role: "assistant", content: text || "(tomt svar)" });
    chat.updated = new Date().toISOString();
    save();
    send("done", { cost });
  } catch (e) {
    console.error(e);
    chat.messages.pop(); // fjern brukerens melding så historikken ikke blir skjev
    save();
    send("error", { error: e instanceof claude.UserError ? e.message : apiErrorText(e) });
  }
  res.end();
});

// ---------- flashcards ----------
app.get("/api/flashcards", (req, res) => res.json(cardsWithState(req.query.today || todayStr())));
app.post("/api/flashcards/:id", (req, res) => {
  const { rating, today } = req.body || {};
  if (!["kunne", "usikker", "ikke"].includes(rating)) return res.status(400).json({ error: "Ugyldig" });
  res.json(rateCard(req.params.id, rating, today || todayStr()));
});

// ---------- plan og fremgang ----------
app.get("/api/plan", (req, res) => {
  const today = /^\d{4}-\d{2}-\d{2}$/.test(req.query.today || "") ? req.query.today : todayStr();
  res.json({ ...plan(today), repetisjon: dueRepetitions(today), kortForfalt: cardsWithState(today).filter((c) => c.isDue).length });
});
app.post("/api/plan/done", (req, res) => {
  const { itemId, done } = req.body || {};
  if (typeof itemId !== "string") return res.status(400).json({ error: "Mangler itemId" });
  markPlan(itemId, !!done);
  res.json({ ok: true });
});
app.post("/api/plan/reset", (req, res) => {
  const db = getDb();
  db.plan = { done: {} };
  save();
  res.json({ ok: true });
});
app.get("/api/progress", (req, res) => res.json(progress()));

// ---------- prøvemodus ----------
app.post("/api/exams", (req, res) => {
  const db = getDb();
  const { examId, minutes } = req.body || {};
  let tasks, tittel;
  if (examId === "gen") {
    const seed = Math.floor(Math.random() * 1e9);
    tasks = generateExam(seed);
    tasks.forEach((t) => { t.created = new Date().toISOString(); db.generated[t.id] = t; });
    tittel = "Ny prøve (genererte tall)";
  } else {
    const ex = EXAMS.find((e) => e.id === examId);
    if (!ex) return res.status(404).json({ error: "Ukjent prøve" });
    tasks = ex.oppgaver;
    tittel = ex.tittel;
  }
  const mins = Math.min(300, Math.max(10, Number(minutes) || 120));
  const session = {
    id: uid("e_"), examId, tittel, taskIds: tasks.map((t) => t.id),
    started: new Date().toISOString(), deadline: new Date(Date.now() + mins * 60000).toISOString(), minutes: mins,
    finished: null, result: null,
  };
  db.exams.push(session);
  save();
  res.json({ session, tasks });
});
app.get("/api/exams", (req, res) => res.json(getDb().exams.slice().reverse()));
app.get("/api/exams/:id", (req, res) => {
  const s = getDb().exams.find((e) => e.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Fant ikke" });
  res.json({ session: s, tasks: s.taskIds.map(findTask).filter(Boolean) });
});
app.post("/api/exams/:id/finish", (req, res) => {
  const db = getDb();
  const s = db.exams.find((e) => e.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Fant ikke" });
  const attempts = db.attempts.filter((a) => a.examSessionId === s.id);
  // Siste forsøk per oppgave teller
  const per = {};
  for (const a of attempts) per[a.taskId] = a;
  const maks = s.taskIds.reduce((sum, id) => sum + (findTask(id)?.deler.reduce((x, d) => x + d.maks, 0) || 0), 0);
  const poeng = Object.values(per).reduce((sum, a) => sum + a.poeng, 0);
  const pct = maks ? Math.round((poeng / maks) * 1000) / 10 : 0;
  s.finished = new Date().toISOString();
  s.result = { poeng, maks, pct, bestatt: pct >= (db.settings.passPct || 40), perTask: Object.values(per).map((a) => ({ taskId: a.taskId, tittel: a.tittel, poeng: a.poeng, maks: a.maks, attemptId: a.id })) };
  save();
  res.json(s);
});

// ---------- notater (les i appen) ----------
app.get("/api/notater", (req, res) => res.json(loadKnowledge().files));
app.get("/api/versjon", async (req, res) => res.json(await versionInfo({ force: req.query.sjekk === "1" })));
app.get("/api/figurer", (req, res) => { res.set("Cache-Control", "private, max-age=3600"); res.json(loadFigures()); });
app.get("/api/notater/:file", (req, res) => {
  const files = loadKnowledge().files;
  if (!files.includes(req.params.file)) return res.status(404).json({ error: "Fant ikke" });
  const dir = process.env.NOTATER_DIR || path.join(ROOT, "notater");
  res.type("text/markdown; charset=utf-8").send(fs.readFileSync(path.join(dir, req.params.file), "utf8"));
});

// ---------- start ----------
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, "0.0.0.0", () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  const kb = loadKnowledge();
  console.log("\n  Måleteknikk-læreren kjører!\n");
  console.log(`  På denne PC-en:   http://localhost:${PORT}`);
  for (const ip of ips) console.log(`  På iPad/mobil:    http://${ip}:${PORT}   (samme Wi-Fi)`);
  console.log(`\n  Versjon: ${localVersion().versjon}`);
  console.log(`  Modell: ${process.env.CLAUDE_MODEL || "claude-sonnet-5-6"}${claude.isMock() ? "  (DEMO-MODUS – ingen API-nøkkel i .env)" : ""}`);
  console.log(`  Kunnskapsbase: ${kb.files.length} notater (ca. ${Math.round(kb.text.length / 3.3 / 1000)}k tokens)`);
  if (keyLooksWrong()) console.log("\n  ADVARSEL: ANTHROPIC_API_KEY i .env ser ikke ut som en Anthropic-nøkkel.\n  Den skal starte med sk-ant-. Lag en på https://platform.claude.com → API Keys.");
  if (PASSWORD) console.log("  Passord er på (APP_PASSWORD).");
  console.log("\n  Stopp med Ctrl+C.\n");
});
