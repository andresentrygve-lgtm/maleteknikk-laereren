import { api, getStatus } from "../api.js";
import { esc, toast, kr } from "../util.js";
import { I } from "../icons.js";

export default async function settings(view) {
  const st = await getStatus(true);
  const u = st.usage;
  const nok = u.usd * (st.nokPerUsd || 11);
  view.innerHTML = `
    <div class="eyebrow">Mer</div>
    <h1 class="title">Innstillinger</h1>
    <div class="list" style="margin:18px 0 28px">
      <a class="item" href="#/fremgang"><div class="grow">Fremgang og studieplan</div><span class="chev">${I.chevron}</span></a>
      <a class="item" href="#/skisser"><div class="grow">Skisser<div class="meta">Alle skissene fra A4-arkene dine</div></div><span class="chev">${I.chevron}</span></a>
      <a class="item" href="#/notat/${encodeURIComponent(st.knowledgeFiles[0] || "")}"><div class="grow">Les notatene<div class="meta">${st.knowledgeFiles.length} notater sendes med til læreren som pensum</div></div><span class="chev">${I.chevron}</span></a>
    </div>
    <div class="grid c2">
      <div class="card stack">
        <label class="field"><span>Ditt navn (læreren bruker det)</span><input type="text" data-navn value="${esc(st.settings.navn || "")}" placeholder="Fornavn" autocomplete="given-name"></label>
        <label class="field"><span>Pt100 α på formelarket</span><select data-alpha>${["3.8", "3.85", "3.91"].map((a) => `<option value="${a}" ${st.settings.alpha === a ? "selected" : ""}>${a.replace(".", ",")}·10⁻³</option>`).join("")}</select></label>
        <p class="tiny muted">Brukes i nye temperaturoppgaver og i rettingen. Retteren godtar alle tre så lenge du skriver hvilken du bruker.</p>
        <label class="field"><span>Dato for sluttprøven</span><input type="date" data-date value="${st.settings.examDate}"></label>
        <button class="btn" data-save>Lagre</button>
      </div>
      <div class="card stack">
        <div class="eyebrow">Modell og kostnad</div>
        <div>${esc(st.model)}${st.mock ? ' <span class="pill warn">Demo-modus</span>' : ""}</div>
        <div class="row between"><span class="muted">Brukt totalt</span><span class="mid">${kr(nok)}</span></div>
        <div class="row between small"><span class="muted">Antall kall</span><span>${u.calls}</span></div>
        <div class="small muted">Anslag: «Les og rett» ≈ ${kr(st.estimates.lesOgRett.nok)} (første i en økt ≈ ${kr(st.estimates.lesOgRett.nokKald)}, fordi notatene (${Math.round(st.estimates.kbTokens / 1000)}k tokens) caches i 1 time). Lærersvar ≈ ${kr(st.estimates.chat.nok)}.</div>
      </div>
    </div>
    <section class="card" data-versjon><div class="eyebrow">Versjon</div><div class="muted small" style="margin-top:6px">Sjekker …</div></section>
    <section class="card">
      <div class="eyebrow" style="margin-bottom:8px">Skrivefelt</div>
      <p class="small">Har du Apple Pencil, tegner bare pennen, og fingre/håndflate ruller og zoomer. Uten Apple Pencil (f.eks. iPad 5. gen. med kapasitiv penn eller finger) tegner én finger, og to fingre ruller/zoomer. Bytt modus med hånd-knappen i skrivefeltet.</p>
      <button class="btn small" data-resetpen>Glem at en penn er brukt</button>
    </section>`;
  const showVersion = async (force) => {
    const box = view.querySelector("[data-versjon]");
    try {
      const v = await api(`/versjon${force ? "?sjekk=1" : ""}`);
      const u = v.oppdatering;
      box.innerHTML = `<div class="row between"><div><div class="eyebrow">Versjon</div><div class="mid" style="margin-top:6px">${esc(v.versjon)}</div></div>
        ${v.repo ? `<button class="btn small" data-sjekk>Se etter oppdatering</button>` : ""}</div>
        ${u ? `<div class="banner update" style="margin:14px 0 6px">Ny versjon <b>${esc(u.versjon)}</b> er klar.</div>
          <ul class="small">${u.nytt.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="small"><b>Slik oppdaterer du:</b> stopp appen (Ctrl+C i det svarte vinduet), dobbeltklikk <b>oppdater.bat</b> i hovedmappen, og start appen igjen. Nøkkelen og fremgangen din blir ikke rørt.</p>`
        : `<p class="muted small" style="margin:10px 0 0">${v.repo ? "Du har nyeste versjon." : "Oppdateringssjekk er ikke satt opp i denne kopien."}</p>`}
        ${v.nytt?.length ? `<details style="margin-top:8px"><summary class="muted small">Nytt i ${esc(v.versjon)}</summary><ul class="small">${v.nytt.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}`;
      box.querySelector("[data-sjekk]")?.addEventListener("click", () => showVersion(true));
    } catch { box.innerHTML = `<div class="eyebrow">Versjon</div><p class="muted small">Kunne ikke sjekke.</p>`; }
  };
  showVersion(false);
  view.querySelector("[data-save]").addEventListener("click", async () => {
    await api("/settings", { body: { navn: view.querySelector("[data-navn]").value, alpha: view.querySelector("[data-alpha]").value, examDate: view.querySelector("[data-date]").value } });
    await getStatus(true);
    toast("Lagret");
  });
  view.querySelector("[data-resetpen]").addEventListener("click", () => { localStorage.removeItem("mt_penSeen"); localStorage.removeItem("mt_inputMode"); toast("Tilbakestilt"); });
}
