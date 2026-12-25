// Skissene fra dine egne A4-ark (kilde-html/). Lastes én gang og brukes overalt.
import { api } from "./api.js";
import { esc, sheet } from "./util.js";
import { I } from "./icons.js";

let FIG = [];
let byId = new Map();

export async function loadFigures() {
  if (FIG.length) return FIG;
  try { FIG = await api("/figurer"); } catch { FIG = []; }
  byId = new Map(FIG.map((f) => [f.id, f]));
  return FIG;
}
export const figures = () => FIG;
export const figById = (id) => byId.get(id);

const src = (f) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.svg)}`;

// En skisse som kan trykkes på for å forstørres
export function figHtml(f, { size = "", caption = true } = {}) {
  if (!f) return "";
  return `<figure class="fig ${size}" data-fig="${f.id}" tabindex="0">
    <div class="paper"><img alt="${esc(f.tittel)}" src="${src(f)}" loading="lazy"></div>
    ${caption ? `<figcaption>${esc(f.tittel)}</figcaption>` : ""}</figure>`;
}

// Finn skisser som passer en tekst. Treff i tittelen teller mest.
export function findFigures(text, { max = 2, tema, exclude = new Set() } = {}) {
  const t = ` ${String(text || "").toLowerCase().replace(/[*_#`$\\]/g, " ")} `;
  const scored = [];
  for (const f of FIG) {
    if (exclude.has(f.id)) continue;
    let s = 0;
    const tt = f.tittel.toLowerCase().replace(/\s*\(.*?\)/g, "").trim();
    if (tt.length > 3 && t.includes(tt)) s += 6;
    for (const w of f.ord) {
      if (w.length < 3) continue;
      const re = new RegExp(`(^|[^a-zæøå0-9])${w.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}`, "i");
      if (re.test(t)) s += w.length > 6 ? 2 : 1.5;
    }
    if (tema && f.tema === tema) s += 0.5;
    if (f.id.startsWith("hefte")) s -= 0.4; // arkene først, studieheftet som reserve
    if (s >= 2) scored.push([s, f]);
  }
  const out = [];
  for (const [, f] of scored.sort((a, b) => b[0] - a[0])) {
    if (out.length >= max) break;
    const ord = new Set(f.ord.slice(0, 3));
    if (out.some((o) => o.tema === f.tema && o.ord.slice(0, 3).some((w) => ord.has(w)))) continue; // samme motiv to ganger
    out.push(f);
  }
  return out;
}

export function openFigure(id) {
  const f = byId.get(id);
  if (!f) return;
  const rel = FIG.filter((x) => x.tema === f.tema && x.id !== f.id).slice(0, 8);
  const s = sheet(`<div class="sheet-head"><div><div class="eyebrow">Skisse · fra ${esc(f.kilde.replace(".html", ""))}-arket</div><h2>${esc(f.tittel)}</h2></div><button class="btn icon ghost" data-close>${I.close}</button></div>
    <div class="paper big-paper"><img alt="${esc(f.tittel)}" src="${src(f)}"></div>
    ${f.tekst.length ? `<ul class="fig-text">${f.tekst.map((l) => `<li>${fmtLine(l)}</li>`).join("")}</ul>` : ""}
    ${rel.length ? `<div class="eyebrow" style="margin:18px 0 8px">Flere skisser i samme tema</div><div class="fig-strip">${rel.map((x) => figHtml(x, { size: "mini" })).join("")}</div>` : ""}`);
  s.el.classList.add("fig-sheet");
}

// V:/M:/K:/P:/+/− får farge, som på arkene
function fmtLine(l) {
  const e = esc(l);
  const m = e.match(/^([VMKP]):\s*/);
  if (m) return `<b class="accent">${m[1]}</b> ${e.slice(m[0].length)}`;
  if (/^\+/.test(l)) return `<span class="ok">${e}</span>`;
  if (/^[−-]\s/.test(l)) return `<span class="bad">${e}</span>`;
  return e;
}

// Ett globalt klikk: alle skisser i appen kan forstørres
document.addEventListener("click", (e) => {
  const f = e.target.closest(".fig[data-fig]");
  if (f) { e.preventDefault(); openFigure(f.dataset.fig); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches?.(".fig[data-fig]")) openFigure(e.target.dataset.fig);
});
