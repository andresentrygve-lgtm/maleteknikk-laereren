// Prøvemodus: hel prøve (3 oppgaver) på tid, rettes etterpå med poeng per deloppgave.
import { api, getStatus } from "../api.js";
import { esc, toast, sheet, kr, fmtDate, hashQuery, barClass } from "../util.js";
import { md } from "../render.js";
import { I } from "../icons.js";
import { taskHeader, gradeHtml, costLine } from "../components.js";
import { openWriter } from "./write.js";
import { getDraft, delDraft } from "../idb.js";
import { exportPages } from "../canvas.js";

const ALL_EXAMS = [
  ["A", "Prøve A (2 EKN A 25)", "HART, dødtid · hydrostatisk/d/p-celle · melassetanken"],
  ["B", "Prøve B (2 EKN B 25)", "formelen, Range/Span/Zero · nivå, radar, kapasitiv · melsiloen"],
  ["C", "Prøve C (2 EKN C 25)", "trykktyper, Reynolds · Pt100, termoelement · varmetanken"],
  ["BAN", "Prøve 2 BAN 25", "kalibrering · Range/Span/Zero · varmetanken"],
  ["gen", "Ny prøve med nye tall", "begreper · tilfeldig måletype · tank-case"],
];

export default async function exam(view, sessionId) {
  if (sessionId) return runExam(view, sessionId);
  const q = hashQuery();
  const [sessions, status, bank] = await Promise.all([api("/exams"), getStatus(), api("/tasks")]);
  // Bare prøvene som finnes i denne kopien (delingsversjonen har bare «nye tall»)
  const LIST = ALL_EXAMS.filter(([id]) => id === "gen" || bank.exams.some((e) => e.id === id));
  const pre = LIST.some(([id]) => id === q.get("start")) ? q.get("start") : LIST[0][0];
  view.innerHTML = `
    <div class="eyebrow">Prøvemodus</div>
    <h1 class="title">Hel prøve på tid</h1>
    <p class="lead">Tre oppgaver som på sluttprøven. Skriv svarene for hånd. Når du leverer, leses alt og rettes med poeng per deloppgave. Hjelpemidler: kalkulator og formelarket – åpne gjerne formelsiden i en annen fane.</p>
    <div class="card">
      <div class="row" style="align-items:flex-end">
        <label class="field" style="flex:2;min-width:220px"><span>Prøve</span><select data-exam>${LIST.map(([id, n]) => `<option value="${id}" ${pre === id ? "selected" : ""}>${n}</option>`).join("")}</select></label>
        <label class="field" style="flex:1;min-width:140px"><span>Tid</span><select data-min><option>60</option><option>90</option><option selected>120</option><option>150</option><option>180</option></select></label>
        <button class="btn accent" data-start>${I.exam} Start prøven</button>
      </div>
      <p class="muted small" data-desc style="margin:12px 0 0"></p>
      <p class="cost" style="margin:6px 0 0">${status.mock ? "Demo-modus" : `Retting av en hel prøve koster ca. ${kr(status.estimates.lesOgRett.nok * 3)}–${kr(status.estimates.lesOgRett.nokKald + status.estimates.lesOgRett.nok * 2)}`}</p>
    </div>
    ${sessions.length ? `<section><div class="eyebrow" style="margin-bottom:10px">Tidligere prøver</div><div class="list">${sessions.map((s) => `
      <a class="item" href="#/prove/${s.id}"><div class="grow"><div>${esc(s.tittel)}</div><div class="meta">${fmtDate(s.started, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}${s.result ? "" : " · ikke levert"}</div></div>
      ${s.result ? `<span class="pill ${s.result.bestatt ? "ok" : "bad"}">${String(s.result.pct).replace(".", ",")} % · ${s.result.bestatt ? "Bestått" : "Ikke bestått"}</span>` : ""}<span class="chev">${I.chevron}</span></a>`).join("")}</div></section>` : ""}`;
  const sel = view.querySelector("[data-exam]");
  const desc = () => (view.querySelector("[data-desc]").textContent = LIST.find((x) => x[0] === sel.value)[2]);
  sel.addEventListener("change", desc); desc();
  view.querySelector("[data-start]").addEventListener("click", async () => {
    const r = await api("/exams", { body: { examId: sel.value, minutes: Number(view.querySelector("[data-min]").value) } });
    location.hash = `#/prove/${r.session.id}`;
  });
}

async function runExam(view, sid) {
  const { session, tasks } = await api(`/exams/${sid}`);
  if (session.result) return showResult(view, session, tasks);
  const keyOf = (t) => `exam:${sid}:${t.id}`;
  let timer, ended = false;

  async function render() {
    const drafts = await Promise.all(tasks.map((t) => getDraft(keyOf(t))));
    view.innerHTML = `
      <div class="row between" style="position:sticky;top:0;background:var(--bg);padding:10px 0;z-index:5;border-bottom:1px solid var(--line)">
        <div><div class="eyebrow">${esc(session.tittel)}</div><div class="timer" data-timer>--:--</div></div>
        <button class="btn accent" data-submit>${I.check} Lever prøven</button>
      </div>
      <div class="bar" style="margin:0 0 20px"><i data-tbar style="width:0%"></i></div>
      ${tasks.map((t, i) => {
        const d = drafts[i];
        const n = d ? (d.pages || []).filter((p) => p.strokes.length).length + (d.photos || []).length : 0;
        return `<div class="card" style="margin-bottom:16px">
          ${taskHeader(t)}
          ${t.deler.map((d) => `<div class="del"><div class="dh"><span class="id">${d.id}</span><div class="grow md">${md(d.tekst)}</div><span class="muted small">${d.maks} p</span></div></div>`).join("")}
          <div class="row between" style="margin-top:10px"><span class="muted small">${n ? `${n} side(r)/bilde(r) skrevet` : "Ikke påbegynt"}</span><button class="btn ${n ? "" : "primary"}" data-w="${i}">${I.pen} ${n ? "Fortsett å skrive" : "Skriv svar"}</button></div>
        </div>`;
      }).join("")}`;
    view.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => {
      const t = tasks[Number(b.dataset.w)];
      openWriter({ key: keyOf(t), task: t, mode: "exam", onClose: render });
    }));
    view.querySelector("[data-submit]").addEventListener("click", () => submit(false));
    tick();
  }

  const start = new Date(session.started).getTime(), end = new Date(session.deadline).getTime();
  function tick() {
    const el = view.querySelector("[data-timer]");
    if (!el) return;
    const left = Math.max(0, end - Date.now());
    const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("warn", left < 10 * 60000);
    view.querySelector("[data-tbar]").style.width = `${Math.min(100, ((Date.now() - start) / (end - start)) * 100)}%`;
    if (left <= 0 && !ended) { ended = true; toast("Tiden er ute! Lever prøven."); }
  }
  timer = setInterval(tick, 1000);

  async function submit() {
    const drafts = await Promise.all(tasks.map((t) => getDraft(keyOf(t))));
    const work = [];
    for (let i = 0; i < tasks.length; i++) {
      const d = drafts[i];
      const imgs = d ? [...(await exportPages(d.pages || [])), ...(d.photos || []).map(({ data, mediaType, w, h }) => ({ data, mediaType, w, h }))] : [];
      work.push({ task: tasks[i], imgs });
    }
    if (!work.some((w) => w.imgs.length)) { toast("Du har ikke skrevet noe ennå", true); return; }
    if (!confirm("Lever prøven nå? Svarene leses og rettes.")) return;
    const s = sheet(`<div class="sheet-head"><h2>Leser besvarelsen …</h2><span class="spinner"></span></div><div data-prog class="muted"></div>`);
    const prog = s.el.querySelector("[data-prog]");
    const reads = [];
    for (const w of work) {
      if (!w.imgs.length) { reads.push(null); continue; }
      prog.textContent = `Leser ${w.task.tittel} (${w.imgs.length} side(r)) …`;
      try {
        // maks 6 bilder per kall
        const r = await api("/read", { body: { images: w.imgs.slice(0, 6).map(({ data, mediaType }) => ({ data, mediaType })), taskId: w.task.id } });
        reads.push(r);
      } catch (e) { s.close(); toast(e.message, true); return; }
    }
    // Vis tolkningene så du kan rette opp feillesing
    s.el.innerHTML = `<div class="sheet-head"><div><div class="eyebrow">Sjekk tolkningen</div><h2>Slik leste jeg besvarelsen</h2></div><button class="btn icon ghost" data-close>${I.close}</button></div>
      <p class="muted small">Rett opp hvis håndskriften er lest feil. Formler som $...$.</p>
      ${work.map((w, i) => reads[i] ? `<div class="card"><div class="eyebrow">${esc(w.task.tittel)}</div>
        <textarea rows="10" data-t="${i}" style="margin-top:8px">${esc(reads[i].transcription.tekst)}</textarea>
        <textarea rows="2" data-sk="${i}" style="margin-top:8px" placeholder="Skisser">${esc(reads[i].transcription.skisser.map((x) => x.beskrivelse).join("\n"))}</textarea>
        ${reads[i].transcription.usikre_steder.length ? `<div class="banner" style="margin:8px 0 0">Usikkert: ${reads[i].transcription.usikre_steder.map(esc).join(" · ")}</div>` : ""}</div>`
      : `<div class="card"><div class="eyebrow">${esc(w.task.tittel)}</div><p class="muted">Ikke besvart – 0 poeng.</p></div>`).join("")}
      <div class="row between" style="margin-top:16px">${costLine(reads.map((r) => r?.cost))}<button class="btn accent" data-grade>Rett prøven</button></div>`;
    s.el.querySelector("[data-grade]").addEventListener("click", async () => {
      const texts = work.map((_, i) => s.el.querySelector(`[data-t="${i}"]`)?.value.trim());
      const sks = work.map((_, i) => (s.el.querySelector(`[data-sk="${i}"]`)?.value || "").split("\n").map((x) => x.trim()).filter(Boolean));
      s.el.innerHTML = `<div class="sheet-head"><h2>Retter prøven …</h2><span class="spinner"></span></div><div data-prog class="muted"></div>`;
      const p2 = s.el.querySelector("[data-prog]");
      for (let i = 0; i < work.length; i++) {
        if (!texts[i]) continue;
        p2.textContent = `Retter ${work[i].task.tittel} …`;
        try { await api("/grade", { body: { taskId: work[i].task.id, answerText: texts[i], sketches: sks[i], examSessionId: sid } }); }
        catch (e) { toast(e.message, true); s.close(); return; }
      }
      await api(`/exams/${sid}/finish`, { body: {} });
      for (const t of tasks) await delDraft(keyOf(t));
      s.close();
      clearInterval(timer);
      exam(view, sid);
    });
  }

  await render();
  return { destroy: () => clearInterval(timer) };
}

async function showResult(view, session, tasks) {
  const r = session.result;
  const attempts = await Promise.all(r.perTask.map((p) => api(`/attempts/${p.attemptId}`)));
  view.innerHTML = `
    <a class="btn small ghost" href="#/prove" style="margin-left:-14px">${I.back} Prøvemodus</a>
    <div class="hero">
      <div><div class="eyebrow">${esc(session.tittel)} · ${fmtDate(session.finished)}</div><h1 class="title">${r.bestatt ? "Bestått" : "Ikke bestått ennå"}</h1><p class="lead" style="margin:0">${String(r.poeng).replace(".", ",")} av ${r.maks} poeng · krav 40 %</p></div>
      <div class="count"><div class="big ${r.bestatt ? "ok" : "bad"}">${String(r.pct).replace(".", ",")}<span class="mid"> %</span></div></div>
    </div>
    <div class="grid c3">${tasks.map((t) => { const a = attempts.find((x) => x.taskId === t.id); const p = a ? Math.round((a.poeng / a.maks) * 100) : 0; return `<div class="card"><div class="eyebrow">${esc(t.tittel)}</div><div class="mid" style="margin:10px 0 8px">${a ? `${String(a.poeng).replace(".", ",")} / ${a.maks}` : "0"}</div><div class="bar ${barClass(p)}"><i style="width:${p}%"></i></div></div>`; }).join("")}</div>
    ${attempts.map((a) => `<section><details><summary class="row between" style="cursor:pointer"><span class="eyebrow">${esc(a.tittel)} – detaljer</span></summary><div style="margin-top:14px">${gradeHtml(a.grading, { poeng: a.poeng, maks: a.maks })}</div></details></section>`).join("")}
    <div style="margin-top:20px">${costLine(attempts.map((a) => a.cost))}</div>`;
}
