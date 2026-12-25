// Alle kall til Claude. API-nøkkelen leses fra .env og forlater aldri serveren.
import Anthropic from "@anthropic-ai/sdk";
import { loadKnowledge } from "./knowledge.js";
import { figureCatalog } from "./figurer.js";
import {
  baseSystem, personal, CHAT_INSTRUCTIONS, TRANSCRIBE_SYSTEM, TRANSCRIBE_SCHEMA,
  GRADE_INSTRUCTIONS, GRADE_SCHEMA,
} from "./prompts.js";
import { getDb, save } from "./store.js";
import * as mock from "./mock.js";

const navn = () => getDb().settings.navn || process.env.NAVN || "";
const MODEL = () => process.env.CLAUDE_MODEL || "claude-sonnet-5-6";
const EFFORT = {
  chat: () => process.env.EFFORT_CHAT || "low",
  transcribe: () => process.env.EFFORT_TRANSCRIBE || "low",
  grade: () => process.env.EFFORT_GRADE || "medium",
};

export function isMock() {
  return process.env.MOCK_CLAUDE === "1" || !process.env.ANTHROPIC_API_KEY;
}

let client = null;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return client;
}

// Server-side fallback: hvis Claude avslår en forespørsel (refusal), prøver API-et
// automatisk en annen modell. Krever en beta-header. Hvis kontoen ikke støtter det,
// slår vi det av og prøver vanlig kall i stedet.
let useFallbacks = process.env.USE_FALLBACKS !== "0";
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

async function create(params) {
  const c = getClient();
  if (useFallbacks) {
    try {
      return await c.beta.messages.create({ ...params, betas: [FALLBACK_BETA], fallbacks: "default" });
    } catch (e) {
      if (!(e instanceof Anthropic.BadRequestError)) throw e;
      console.warn("Kall med fallbacks ble avvist – prøver uten:", e.message);
      useFallbacks = false;
    }
  }
  return c.messages.create(params);
}

function streamMsg(params) {
  const c = getClient();
  if (useFallbacks) return c.beta.messages.stream({ ...params, betas: [FALLBACK_BETA], fallbacks: "default" });
  return c.messages.stream(params);
}

// ---------- kostnad ----------
const num = (v, d) => (v === undefined || v === "" ? d : Number(v));
export function prices() {
  return {
    input: num(process.env.PRICE_INPUT, 2),
    output: num(process.env.PRICE_OUTPUT, 10),
    cacheWrite: num(process.env.PRICE_CACHE_WRITE_1H, 4),
    cacheRead: num(process.env.PRICE_CACHE_READ, 0.1),
    nok: num(process.env.NOK_PER_USD, 11),
  };
}

export function costOf(usage) {
  if (!usage) return { usd: 0, nok: 0 };
  const p = prices();
  const usd =
    ((usage.input_tokens || 0) * p.input +
      (usage.output_tokens || 0) * p.output +
      (usage.cache_creation_input_tokens || 0) * p.cacheWrite +
      (usage.cache_read_input_tokens || 0) * p.cacheRead) / 1e6;
  return { usd, nok: usd * p.nok };
}

function track(kind, usage) {
  const cost = costOf(usage);
  const db = getDb();
  db.usage.usd += cost.usd;
  db.usage.calls += 1;
  db.usage.byKind[kind] = (db.usage.byKind[kind] || 0) + cost.usd;
  save();
  return {
    ...cost,
    tokens: {
      inn: usage?.input_tokens || 0,
      ut: usage?.output_tokens || 0,
      cacheSkriv: usage?.cache_creation_input_tokens || 0,
      cacheLes: usage?.cache_read_input_tokens || 0,
    },
  };
}

function systemBlocks() {
  // Én stabil blokk som caches i 1 time: persona + konvensjoner + alle notatene.
  return [{ type: "text", text: personal(baseSystem(loadKnowledge().text, figureCatalog()), navn()), cache_control: { type: "ephemeral", ttl: "1h" } }];
}

function textOf(msg) {
  return msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
}

function checkStop(msg) {
  if (msg.stop_reason === "refusal") {
    throw new UserError("Claude ville ikke svare på denne forespørselen. Prøv å formulere den annerledes.");
  }
  if (msg.stop_reason === "max_tokens") {
    throw new UserError("Svaret ble for langt og ble kuttet. Prøv med færre sider om gangen.");
  }
}

export class UserError extends Error {}

async function structured(kind, params, schema) {
  // Strukturert JSON-svar. schema_enforcement_failed → prøv én gang til.
  for (let attempt = 0; attempt < 2; attempt++) {
    const msg = await create({ ...params, output_config: { ...(params.output_config || {}), format: { type: "json_schema", schema } } });
    const cost = track(kind, msg.usage);
    if (msg.stop_reason === "schema_enforcement_failed") continue;
    checkStop(msg);
    try {
      return { data: JSON.parse(textOf(msg)), cost };
    } catch {
      if (attempt === 1) throw new UserError("Fikk et ugyldig svar fra Claude. Prøv igjen.");
    }
  }
  throw new UserError("Claude klarte ikke å lage et gyldig svar. Prøv igjen.");
}

// ---------- 1. Les håndskrift ----------
export async function transcribe({ images, context, parts }) {
  if (isMock()) return mock.transcribe({ images, context, parts });
  const content = [];
  images.forEach((img, i) => {
    if (images.length > 1) content.push({ type: "text", text: `Side ${i + 1}:` });
    content.push({ type: "image", source: { type: "base64", media_type: img.mediaType || "image/jpeg", data: img.data } });
  });
  content.push({
    type: "text",
    text: `${context ? `Oppgaven studenten svarer på (bare som hjelp til å tolke ord og symboler):\n${context}\n\n` : ""}Gjengi det studenten har skrevet og beskriv skissene.`,
  });
  return structured("les", {
    model: MODEL(),
    max_tokens: 8000,
    system: TRANSCRIBE_SYSTEM,
    output_config: { effort: EFFORT.transcribe() },
    messages: [{ role: "user", content }],
  }, TRANSCRIBE_SCHEMA);
}

// ---------- 2. Rett besvarelse ----------
export async function grade({ task, parts, answerText, sketches, alpha }) {
  if (isMock()) return mock.grade({ task, parts, answerText, sketches });
  const delTekst = parts.map((p) =>
    `### Deloppgave ${p.id}) – ${p.maks} poeng${p.tegnOgForklar ? " – «tegn og forklar» (vurder mot de 6 punktene)" : ""}\n${p.tekst}\n\nFasit/sensorveiledning:\n${p.fasit || "(ingen fasit – bruk notatene)"}`
  ).join("\n\n");
  const skisser = sketches?.length ? sketches.map((s, i) => `${i + 1}. ${s}`).join("\n") : "(ingen skisser)";
  const text = `${personal(GRADE_INSTRUCTIONS, navn())}

Formelarket studenten bruker har α = ${alpha}·10⁻³ for Pt100.

<oppgave>
## ${task.tittel} (${task.kilde})
${task.intro || ""}

${delTekst}
</oppgave>

<besvarelse>
${answerText}
</besvarelse>

<skisser_beskrevet>
${skisser}
</skisser_beskrevet>

Rett besvarelsen. Lag én post i «deler» for hver deloppgave over (bruk samme id). Maks totalt: ${parts.reduce((s, p) => s + p.maks, 0)} poeng.`;
  return structured("rett", {
    model: MODEL(),
    max_tokens: 16000,
    system: systemBlocks(),
    output_config: { effort: EFFORT.grade() },
    messages: [{ role: "user", content: text }],
  }, GRADE_SCHEMA);
}

// ---------- 3. Lærer-chat (strømmes) ----------
export async function chatStream({ messages, onText, onThinking }) {
  if (isMock()) return mock.chatStream({ messages, onText });
  // Første melding får rolle-instruksen foran, så systemblokken kan deles (caches) med rettingen.
  const msgs = messages.map((m, i) => ({
    role: m.role,
    content: i === 0 && m.role === "user" ? `${personal(CHAT_INSTRUCTIONS, navn())}\n\n---\n\n${m.content}` : m.content,
  }));
  // Cache samtalen så langt (siste melding), så neste spørsmål blir billig.
  const last = msgs[msgs.length - 1];
  last.content = [{ type: "text", text: last.content, cache_control: { type: "ephemeral" } }];
  const stream = streamMsg({
    model: MODEL(),
    max_tokens: 16000,
    system: systemBlocks(),
    output_config: { effort: EFFORT.chat() },
    messages: msgs,
  });
  for await (const ev of stream) {
    if (ev.type === "content_block_start" && ev.content_block.type === "thinking") onThinking?.();
    if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") onText(ev.delta.text);
  }
  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") onText("\n\n*Læreren kunne ikke svare på dette. Prøv å spørre på en annen måte.*");
  return { cost: track("chat", final.usage) };
}

// Grovt anslag (vises på knappene før du trykker).
export function estimates() {
  const p = prices();
  const kbTokens = Math.round(loadKnowledge().text.length / 3.3);
  const read = (2 * 1600 * p.input + 900 * p.output) / 1e6;              // ~2 sider + tolkning
  const gradeCached = (kbTokens * p.cacheRead + 2500 * p.input + 3500 * p.output) / 1e6;
  const gradeCold = (kbTokens * p.cacheWrite + 2500 * p.input + 3500 * p.output) / 1e6;
  const chatCached = (kbTokens * p.cacheRead + 800 * p.input + 1200 * p.output) / 1e6;
  return {
    kbTokens,
    lesOgRett: { nok: (read + gradeCached) * p.nok, nokKald: (read + gradeCold) * p.nok },
    chat: { nok: chatCached * p.nok, nokKald: ((kbTokens * p.cacheWrite + 2000 * p.output) / 1e6) * p.nok },
  };
}
