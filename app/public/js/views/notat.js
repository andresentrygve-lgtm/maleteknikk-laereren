// Les notatene dine i appen.
import { api } from "../api.js";
import { md } from "../render.js";
import { I } from "../icons.js";
import { hashQuery, esc } from "../util.js";
import { findFigures, figHtml } from "../figures.js";

export default async function notat(view, file) {
  const res = await fetch(`/api/notater/${encodeURIComponent(file)}`);
  if (!res.ok) throw new Error("Fant ikke notatet");
  const text = await res.text();
  const files = await api("/notater");
  view.innerHTML = `
    <div class="row between"><a class="btn small ghost" href="#/" style="margin-left:-14px">${I.back} Tilbake</a>
    <select data-f style="width:auto">${files.map((f) => `<option ${f === file ? "selected" : ""}>${esc(f)}</option>`).join("")}</select></div>
    <article class="md" style="margin-top:14px">${md(text)}</article>`;
  // Skisser fra arkene rett under overskriften de hører til (hver skisse bare én gang)
  const used = new Set();
  view.querySelectorAll("article h2, article h3, article h4").forEach((h) => {
    const figs = findFigures(h.textContent, { max: 2, exclude: used }).filter((f) => {
      // krever treff i selve overskriften, ikke bare i et løst ord
      const t = h.textContent.toLowerCase();
      const core = f.tittel.toLowerCase().replace(/\s*\(.*?\)/g, "").split(/[,–\/]| og /)[0].trim();
      return (core.length > 3 && t.includes(core)) || (f.ord[0] && f.ord[0].length > 2 && t.includes(f.ord[0]));
    });
    if (!figs.length) return;
    // to treff under samme overskrift må være samme tema (ultralyd nivå ≠ ultralyd strømning)
    if (figs.length > 1 && figs[1].tema !== figs[0].tema) figs.length = 1;
    figs.forEach((f) => used.add(f.id));
    h.insertAdjacentHTML("afterend", `<div class="fig-row">${figs.map((f) => figHtml(f, { size: "inline" })).join("")}</div>`);
  });
  view.querySelector("[data-f]").addEventListener("change", (e) => (location.hash = `#/notat/${encodeURIComponent(e.target.value)}`));
  const a = hashQuery().get("a");
  if (a) {
    const h = [...view.querySelectorAll("h1,h2,h3,h4")].find((x) => x.textContent.trim().startsWith(a.trim()));
    if (h) { h.style.color = "var(--accent)"; setTimeout(() => h.scrollIntoView({ block: "start" }), 30); }
  }
}
