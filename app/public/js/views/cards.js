// Flashcards med repetisjon (Leitner): kort du kan, kommer sjeldnere.
import { api } from "../api.js";
import { esc, todayStr, TEMA_NAVN } from "../util.js";
import { md } from "../render.js";
import { I } from "../icons.js";
import { findFigures, figHtml } from "../figures.js";

export default async function cards(view, tema) {
  const all = await api(`/flashcards?today=${todayStr()}`);
  let mode = "due";
  let deck = [], i = 0, flipped = false, stats = { kunne: 0, usikker: 0, ikke: 0 };

  function build() {
    let list = tema ? all.filter((c) => c.tema === tema) : all;
    if (mode === "due") list = list.filter((c) => c.isDue);
    deck = [...list].sort((a, b) => a.box - b.box || Math.random() - 0.5);
    i = 0; flipped = false;
  }
  build();
  if (!deck.length && mode === "due") { mode = "all"; build(); }

  function render() {
    const c = deck[i];
    const temaer = [...new Set(all.map((x) => x.tema))];
    view.innerHTML = `
      <div class="eyebrow">Flashcards</div>
      <h1 class="title">${tema ? esc(TEMA_NAVN[tema]) : "Alle temaer"}</h1>
      <div class="row" style="margin:14px 0 20px">
        <div class="seg"><button data-m="due" class="${mode === "due" ? "on" : ""}">Forfalt (${(tema ? all.filter((x) => x.tema === tema) : all).filter((x) => x.isDue).length})</button><button data-m="all" class="${mode === "all" ? "on" : ""}">Alle</button></div>
        <select data-tema style="width:auto"><option value="">Alle temaer</option>${temaer.map((t) => `<option value="${t}" ${t === tema ? "selected" : ""}>${esc(TEMA_NAVN[t])}</option>`).join("")}</select>
      </div>
      ${c ? `
        <div class="row between small muted" style="margin-bottom:8px"><span>${i + 1} / ${deck.length}</span><span>Boks ${c.box} av 5 · ${esc(TEMA_NAVN[c.tema])}</span></div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${(i / deck.length) * 100}%"></i></div>
        <div class="card fc" data-flip>
          <div class="front">${esc(c.front)}</div>
          ${flipped ? `<div class="back md">${md(c.back)}</div>${(() => { const f = findFigures(c.front, { max: 1, tema: c.tema })[0] || findFigures(c.front + " " + c.back, { max: 1, tema: c.tema })[0]; return f ? `<div class="fc-fig">${figHtml(f, { size: "inline" })}</div>` : ""; })()}` : `<div class="muted small" style="margin-top:22px">Tenk (eller skriv) svaret – trykk for å snu</div>`}
        </div>
        ${flipped ? `<div class="row" style="justify-content:center;margin-top:16px">
          <button class="btn" data-r="ikke" style="border-color:rgba(248,113,113,.5)">Kunne ikke</button>
          <button class="btn" data-r="usikker" style="border-color:rgba(251,191,36,.5)">Usikker</button>
          <button class="btn primary" data-r="kunne">Kunne</button></div>` : ""}`
      : `<div class="card" style="text-align:center;padding:40px"><div class="accent" style="width:48px;margin:0 auto">${I.check}</div><h2 style="margin-top:10px">Ferdig for nå</h2>
          <p class="muted">Kunne: ${stats.kunne} · Usikker: ${stats.usikker} · Kunne ikke: ${stats.ikke}</p><button class="btn" data-m="all">Øv på alle kortene</button></div>`}`;
  }
  render();
  view.addEventListener("click", async (e) => {
    if (e.target.closest(".fig")) return; // skissen forstørres i stedet for å snu kortet
    const t = e.target.closest("[data-flip],[data-r],[data-m]");
    if (!t) return;
    if (t.dataset.flip !== undefined) { flipped = !flipped; render(); }
    else if (t.dataset.m) { mode = t.dataset.m; build(); render(); }
    else if (t.dataset.r) {
      const c = deck[i];
      const st = await api(`/flashcards/${c.id}`, { body: { rating: t.dataset.r, today: todayStr() } });
      Object.assign(all.find((x) => x.id === c.id), st, { isDue: st.due <= todayStr() });
      stats[t.dataset.r]++;
      if (t.dataset.r === "ikke") deck.push(c); // ta den igjen senere i økta
      i++; flipped = false; render();
    }
  });
  view.addEventListener("change", (e) => { if (e.target.matches("[data-tema]")) location.hash = "#/kort" + (e.target.value ? "/" + e.target.value : ""); });
}
