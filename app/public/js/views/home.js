import { api, getStatus } from "../api.js";
import { esc, todayStr, fmtDate, barClass, toast } from "../util.js";
import { I } from "../icons.js";
import { openWriter } from "./write.js";
import { findFigures, figHtml } from "../figures.js";

export default async function home(view) {
  const today = todayStr();
  const [plan, prog, status] = await Promise.all([api(`/plan?today=${today}`), api("/progress"), getStatus(true)]);
  const day = plan.days.find((d) => d.date === today) || plan.days.find((d) => d.date > today) || plan.days.at(-1);
  const weak = prog.tema.filter((t) => t.mastery != null).sort((a, b) => a.mastery - b.mastery)[0];

  view.innerHTML = `
    ${status.mock ? `<div class="banner">Demo-modus: ingen API-nøkkel funnet i <code>.env</code>. «Les og rett» og læreren gir eksempelsvar.</div>` : ""}
    ${status.settings.navn ? "" : `<form class="card row" data-navnform style="margin-bottom:18px;align-items:flex-end">
      <label class="field" style="flex:1;min-width:180px"><span>Velkommen! Hva heter du?</span><input type="text" placeholder="Fornavn" autocomplete="given-name" required></label>
      <button class="btn primary">Lagre</button></form>`}
    <div class="hero">
      <div>
        <div class="eyebrow">${fmtDate(today, { weekday: "long", day: "numeric", month: "long" })}</div>
        <h1 class="title">${plan.daysLeft > 0 ? `Klar for dagens økt${status.settings.navn ? ", " + esc(status.settings.navn) : ""}` : plan.daysLeft === 0 ? "Prøvedag – lykke til!" : "Prøven er over"}</h1>
        <p class="lead" style="margin:0">Sluttprøve ${fmtDate(plan.exam, { day: "numeric", month: "long" })} · krav 40 %</p>
      </div>
      <div class="count"><div class="big">${Math.max(0, plan.daysLeft)}</div><div class="eyebrow">dager igjen</div></div>
    </div>

    <section>
      <div class="section-head"><div><div class="eyebrow">Dag ${day.dag} av ${plan.days.length}</div><h2 style="margin-top:4px">${esc(day.tittel)}</h2></div><a class="btn small" href="#/plan">Hele planen</a></div>
      <div class="card today-card"><div class="items">${day.items.map(itemHtml).join("")}</div>${(() => { const fs = findFigures(day.tittel, { max: 3, tema: day.tema }); return fs.length ? `<div class="fig-strip" style="margin-top:14px">${fs.map((f) => figHtml(f, { size: "mini" })).join("")}</div>` : ""; })()}</div>
    </section>

    <section>
      <div class="grid c3">
        <a class="card" href="#/kort"><div class="eyebrow">Flashcards</div><div class="big" style="margin-top:10px">${plan.kortForfalt}</div><div class="muted small">kort å repetere i dag</div></a>
        <a class="card" href="#/oppgaver"><div class="eyebrow">Repetisjon</div><div class="big" style="margin-top:10px">${plan.repetisjon.length}</div><div class="muted small">oppgaver du bør ta igjen</div></a>
        <a class="card" href="#/fremgang"><div class="eyebrow">Svakeste tema</div><div class="mid" style="margin-top:14px">${weak ? esc(weak.navn) : "–"}</div><div class="muted small">${weak ? `${weak.mastery} % mestring` : "Løs noen oppgaver først"}</div></a>
      </div>
    </section>

    ${plan.repetisjon.length ? `<section><div class="eyebrow" style="margin-bottom:10px">Øv på dette i dag</div><div class="list">${plan.repetisjon.map((r) => `
      <a class="item" href="${r.gen ? `#/oppgaver?gen=${r.gen}` : `#/oppgave/${encodeURIComponent(r.taskId)}`}" data-gen="${r.gen || ""}">
        <div class="grow"><div>${esc(r.tittel)}</div><div class="meta">Sist ${r.pct} % · ${fmtDate(r.date)}${r.gen ? " · ny variant med nye tall" : ""}</div></div><span class="chev">${I.chevron}</span></a>`).join("")}</div></section>` : ""}

    <section>
      <div class="eyebrow" style="margin-bottom:10px">Fremgang</div>
      <div class="grid c3">${prog.tema.map((t) => `
        <div><div class="row between small"><span>${esc(t.navn)}</span><span class="muted">${t.mastery == null ? "–" : t.mastery + " %"}</span></div><div class="bar ${barClass(t.mastery)}"><i style="width:${t.mastery || 0}%"></i></div></div>`).join("")}</div>
    </section>

    <section>
      <div class="row">
        <button class="btn primary" data-free>${I.pen} Skriv fritt og få rettet</button>
        <a class="btn" href="#/laerer">${I.chat} Spør læreren</a>
        <a class="btn" href="#/prove">${I.exam} Prøvemodus</a>
        <a class="btn" href="#/skisser">${I.image} Skisser</a>
      </div>
    </section>`;

  // Ny versjon? (sjekkes i bakgrunnen, viser et lite varsel øverst)
  api("/versjon").then((v) => {
    if (!v.oppdatering || !view.isConnected) return;
    view.insertAdjacentHTML("afterbegin", `<a class="banner update" href="#/innstillinger">Ny versjon ${esc(v.oppdatering.versjon)} er klar · dobbeltklikk <b>oppdater.bat</b> på PC-en · se hva som er nytt →</a>`);
  }).catch(() => {});
  view.querySelector("[data-navnform]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await api("/settings", { body: { navn: e.target.querySelector("input").value } });
    await getStatus(true);
    home(view);
  });
  view.querySelectorAll(".check").forEach((el) => el.addEventListener("click", async (e) => {
    if (e.target.closest("a")) return;
    const done = !el.classList.contains("done");
    el.classList.toggle("done", done);
    await api("/plan/done", { body: { itemId: el.dataset.id, done } }).catch((er) => toast(er.message, true));
  }));
  view.querySelectorAll("[data-gen]").forEach((a) => a.addEventListener("click", async (e) => {
    if (!a.dataset.gen) return;
    e.preventDefault();
    const t = await api("/tasks/generate", { body: { kind: a.dataset.gen } });
    location.hash = `#/oppgave/${encodeURIComponent(t.id)}`;
  }));
  view.querySelector("[data-free]").addEventListener("click", () => openWriter({ key: "draft:fri", mode: "grade", title: "Skriv fritt. Når du trykker «Les og rett», kan du skrive inn oppgaveteksten." }));
}

export function itemHtml(it) {
  const link = it.type === "les" ? `#/notat/${encodeURIComponent(it.file)}?a=${encodeURIComponent(it.anchor)}`
    : it.type === "kort" ? `#/kort${it.tema ? "/" + it.tema : ""}`
    : it.type === "oppgave" ? `#/oppgave/${encodeURIComponent(it.taskId)}`
    : it.type === "gen" ? `#/oppgaver?gen=${it.gen}`
    : it.type === "prove" ? `#/prove?start=${it.examId}`
    : it.type === "rep" ? "#/oppgaver?rep=1"
    : it.type === "formel" ? "#/formler" : "#/";
  return `<div class="check ${it.done ? "done" : ""}" data-id="${esc(it.id)}"><span class="box">${it.done ? I.check : ""}</span><span class="txt grow">${esc(it.tekst)}</span><a class="btn small" href="${link}">Åpne</a></div>`;
}
