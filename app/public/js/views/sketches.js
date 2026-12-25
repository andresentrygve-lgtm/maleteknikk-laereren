// Alle skissene fra arkene dine, sortert etter tema. Trykk for å forstørre.
import { figures, figHtml, openFigure } from "../figures.js";
import { TEMA_NAVN, esc } from "../util.js";

const REKKE = ["kalibrering", "kommunikasjon", "trykk", "niva", "temperatur", "stromning", "tank"];

export default async function sketches(view, open) {
  const all = figures();
  let tema = "";
  let q = "";
  const render = () => {
    const list = all.filter((f) => (!tema || f.tema === tema) && (!q || (f.tittel + " " + f.ord.join(" ") + " " + f.tekst.join(" ")).toLowerCase().includes(q)));
    const groups = REKKE.map((t) => [t, list.filter((f) => f.tema === t)]).filter(([, l]) => l.length);
    view.querySelector("[data-list]").innerHTML = groups.length
      ? groups.map(([t, l]) => `<section><div class="eyebrow" style="margin-bottom:10px">${esc(TEMA_NAVN[t] || t)} · ${l.length}</div><div class="fig-grid">${l.map((f) => figHtml(f)).join("")}</div></section>`).join("")
      : `<div class="empty">Ingen skisser passer «${esc(q)}»</div>`;
  };
  view.innerHTML = `
    <div class="eyebrow">Fra dine A4-ark</div>
    <h1 class="title">Skisser</h1>
    <p class="lead">${all.length} skisser fra notatarkene og studieheftet. Trykk på en skisse for å se den stort, med stikkordene fra arket (V = virkemåte · M = slik måles det · K = komponenter · P = plassering · + / −).</p>
    <div class="row" style="margin:6px 0 4px">
      <input type="search" placeholder="Søk: radar, Pt100, d/p …" data-q style="flex:1;min-width:200px">
    </div>
    <div class="chips" data-tema>
      <button class="pill on" data-t="">Alle</button>
      ${REKKE.filter((t) => all.some((f) => f.tema === t)).map((t) => `<button class="pill" data-t="${t}">${esc(TEMA_NAVN[t] || t)}</button>`).join("")}
    </div>
    <div data-list></div>`;
  view.querySelector("[data-q]").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); render(); });
  view.querySelector("[data-tema]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-t]");
    if (!b) return;
    tema = b.dataset.t;
    view.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  render();
  if (open) openFigure(open);
}
