// Enkel lagring i én JSON-fil (data/db.json). Ingen native avhengigheter, så det
// virker på Windows uten byggeverktøy. Skriver atomisk (tmp-fil + rename) og tar
// en daglig sikkerhetskopi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR || path.join(here, "..", "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const EMPTY = () => ({
  version: 1,
  attempts: [],       // besvarelser som er rettet
  exams: [],          // prøvemodus-økter
  flashcards: {},     // kortId -> { box, due, seen, right, wrong }
  plan: { done: {} }, // dato (YYYY-MM-DD) -> [punkt-id]
  chats: [],          // { id, title, updated, messages: [{role, content}] }
  generated: {},      // genererte oppgaver, id -> oppgave
  usage: { usd: 0, calls: 0, byKind: {} },
  settings: { alpha: "3.91", examDate: "2027-01-13", passPct: 40 },
});

let db = null;
let writeTimer = null;

function load() {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_FILE)) {
    try {
      db = { ...EMPTY(), ...JSON.parse(fs.readFileSync(DB_FILE, "utf8")) };
    } catch (e) {
      const broken = DB_FILE + "." + Date.now() + ".bak";
      fs.copyFileSync(DB_FILE, broken);
      console.error(`db.json kunne ikke leses – kopi lagret som ${broken}. Starter med tom database.`);
      db = EMPTY();
    }
  } else {
    db = EMPTY();
  }
  db.settings = { ...EMPTY().settings, ...db.settings };
  return db;
}

function flush() {
  writeTimer = null;
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
  // daglig sikkerhetskopi
  const day = new Date().toISOString().slice(0, 10);
  const bak = path.join(DATA_DIR, `db-${day}.bak`);
  if (!fs.existsSync(bak)) fs.copyFileSync(DB_FILE, bak);
}

export function getDb() {
  return load();
}

export function save() {
  load();
  if (!writeTimer) writeTimer = setTimeout(flush, 150);
}

export function saveNow() {
  if (writeTimer) clearTimeout(writeTimer);
  if (db) flush();
}

export function uid(prefix = "") {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

process.on("SIGINT", () => { saveNow(); process.exit(0); });
process.on("SIGTERM", () => { saveNow(); process.exit(0); });
