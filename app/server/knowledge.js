// Leser fagstoffet (notater/) som sendes med til Claude som kunnskapsbase.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, "..", "..");
const NOTATER = process.env.NOTATER_DIR || path.join(ROOT, "notater");

let cache = null;

export function loadKnowledge() {
  if (cache) return cache;
  let files = [];
  try {
    files = fs.readdirSync(NOTATER).filter((f) => f.endsWith(".md")).sort();
  } catch {
    console.warn(`Fant ikke notater i ${NOTATER}. Læreren svarer da uten kunnskapsbase.`);
  }
  const parts = files.map((f) => {
    const text = fs.readFileSync(path.join(NOTATER, f), "utf8");
    return `<notat fil="${f}">\n${text.trim()}\n</notat>`;
  });
  cache = {
    files,
    text: parts.join("\n\n"),
  };
  return cache;
}
