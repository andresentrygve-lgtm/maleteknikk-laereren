// Versjon og sjekk etter oppdatering (leser versjon.json på GitHub, maks hver 6. time).
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const FILE = fileURLToPath(new URL("../versjon.json", import.meta.url));
let cache = { at: 0, remote: null };

export function localVersion() {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return { versjon: "0.0.0", nytt: [] }; }
}

// 1.10.0 > 1.9.3
export function newer(a, b) {
  const pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0);
  return false;
}

export async function versionInfo({ force = false } = {}) {
  const local = localVersion();
  const out = { versjon: local.versjon, dato: local.dato, nytt: local.nytt || [], repo: local.repo || "", oppdatering: null };
  if (!local.repo || process.env.UPDATE_CHECK === "0") return out;
  if (force || Date.now() - cache.at > 6 * 3600e3) {
    try {
      const url = `https://raw.githubusercontent.com/${local.repo}/${local.branch || "main"}/app/versjon.json`;
      const r = await fetch(url, { signal: AbortSignal.timeout(5000), headers: { "Cache-Control": "no-cache" } });
      cache = { at: Date.now(), remote: r.ok ? await r.json() : null };
    } catch {
      cache = { at: Date.now() - 5 * 3600e3, remote: null }; // prøv igjen om en time
    }
  }
  const rem = cache.remote;
  if (rem && newer(rem.versjon, local.versjon)) out.oppdatering = { versjon: rem.versjon, dato: rem.dato, nytt: rem.nytt || [] };
  return out;
}
