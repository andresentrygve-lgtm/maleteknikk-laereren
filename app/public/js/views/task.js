import { api } from "../api.js";
import { esc, toast, sheet, fmtDate, barClass } from "../util.js";
import { md, mdInline } from "../render.js";
import { I } from "../icons.js";
import { taskHeader, gradeHtml, costLine } from "../components.js";
import { openWriter } from "./write.js";
import { findFigures, figHtml } from "../figures.js";

export default async function taskView(view, id) {
  const [task, attempts] = await Promise.all([api(`/tasks/${encodeURIComponent(id)}`), api(`/attempts?taskId=${encodeURIComponent(id)}`)]);
  const hintLevel = {}; // delId -> 0..3

  const render = () => {
    view.innerHTML = `
      <a class="btn small ghost" href="#/oppgaver" style="margin-left:-14px">${I.back} Oppgaver</a>
      ${taskHeader(task)}
      <div class="row" style="margin:18px 0 8px">
        <button class="btn accent" data-all>${I.pen} Svar på hele oppgaven</button>
        ${task.gen ? `<button class="btn" data-new>${I.rotate} Nye tall</button>` : ""}
        <button class="btn" data-ask>${I.chat} Spør læreren</button>
      </div>
      <div style="margin-top:12px">${task.deler.map(delHtml).join("")}</div>
      ${attempts.length ? `<section><div class="eyebrow" style="margin-bottom:8px">Dine forsøk</div><div class="list">${attempts.map((a) => `
        <button class="item" style="width:100%;background:none;border-left:0;border-right:0;border-top:0;text-align:left;cursor:pointer" data-att="${a.id}">
          <div class="grow"><div>${fmtDate(a.date, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · deloppgave ${a.delIds.join(", ")}</div><div class="meta">${esc(a.oppsummering || "").slice(0, 120)}</div></div>
          <span class="pill ${barClass((a.poeng / a.maks) * 100)}">${Math.round((a.poeng / a.maks) * 100)} %</span></button>`).join("")}</div></section>` : ""}`;
  };

  function delHtml(d) {
    const lvl = hintLevel[d.id] || 0;
    const hints = (d.hint || []).slice(0, Math.min(lvl, 2)).map((h, i) => `<div class="reveal"><div class="eyebrow accent">Hint ${i + 1}</div><div class="md">${md(h)}</div></div>`).join("");
    const figs = lvl >= 3 ? findFigures(`${d.tekst} ${String(d.fasit).slice(0, 400)}`, { max: 2, tema: d.tema }) : [];
    const fasit = lvl >= 3 ? `<div class="reveal" style="border-color:var(--ok)"><div class="eyebrow ok">Løsning</div><div class="md">${md(d.fasit)}</div>${figs.length ? `<div class="fig-row">${figs.map((f) => figHtml(f, { size: "inline" })).join("")}</div>` : ""}</div>` : "";
    const nextLabel = lvl === 0 ? "Hint 1" : lvl === 1 ? "Hint 2" : lvl === 2 ? "Vis løsning" : null;
    return `<div class="del">
      <div class="dh"><span class="id">${esc(d.id)}</span><div class="grow md">${md(d.tekst)}</div><span class="muted small" style="white-space:nowrap">${d.maks} p</span></div>
      <div style="margin-left:40px">
        ${d.tegnOgForklar ? `<div class="tiny muted" style="margin:4px 0 8px">Tegn og forklar: navn · grunnleggende virkemåte · hvordan metoden fungerer · instrumenter/komponenter · plassering · fordeler/ulemper</div>` : ""}
        <div class="row" style="margin-top:6px">
          <button class="btn small" data-one="${d.id}">${I.pen} Svar</button>
          ${nextLabel ? `<button class="btn small ghost" data-hint="${d.id}">${nextLabel}</button>` : ""}
        </div>
        ${hints}${fasit}
      </div>
    </div>`;
  }

  render();
  view.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-all],[data-one],[data-hint],[data-ask],[data-att],[data-new]");
    if (!t) return;
    if (t.dataset.all !== undefined) write(task.deler.map((d) => d.id));
    else if (t.dataset.one) write([t.dataset.one]);
    else if (t.dataset.hint) {
      const lvl = hintLevel[t.dataset.hint] || 0;
      if (lvl === 2 && !confirm("Har du prøvd selv først? Du lærer mest av å prøve før du ser løsningen.")) return;
      hintLevel[t.dataset.hint] = lvl + 1;
      render();
    } else if (t.dataset.ask !== undefined) {
      sessionStorage.setItem("mt_chat_seed", JSON.stringify({
        context: `Jeg jobber med denne oppgaven (${task.kilde}):\n${task.tittel}\n${task.intro || ""}\n${task.deler.map((d) => `${d.id}) ${d.tekst}`).join("\n")}`,
        message: "Jeg vil løse denne selv. Kan du gi meg hint 1 til den første deloppgaven, uten å gi meg svaret?",
      }));
      location.hash = "#/laerer";
    } else if (t.dataset.new !== undefined) {
      const nt = await api("/tasks/generate", { body: { kind: task.gen } });
      location.hash = `#/oppgave/${encodeURIComponent(nt.id)}`;
    } else if (t.dataset.att) {
      const a = await api(`/attempts/${t.dataset.att}`);
      const s = sheet(`<div class="sheet-head"><div><div class="eyebrow">${fmtDate(a.date)}</div><h2>${esc(a.tittel)}</h2></div><button class="btn icon ghost" data-close>${I.close}</button></div>
        ${gradeHtml(a.grading, { poeng: a.poeng, maks: a.maks })}
        <details style="margin-top:18px"><summary class="muted">Ditt svar (tolket)</summary><div class="card md" style="margin-top:10px">${md(a.answerText)}</div>${(a.sketches || []).map((s) => `<p class="muted small">Skisse: ${esc(s)}</p>`).join("")}</details>
        <div style="margin-top:14px">${costLine([a.cost])}</div>`);
    }
  });

  function write(delIds) {
    openWriter({
      key: `draft:${task.id}:${delIds.join("")}`, task, delIds, mode: "grade",
      onGraded: async () => { const list = await api(`/attempts?taskId=${encodeURIComponent(task.id)}`); attempts.splice(0, attempts.length, ...list); render(); },
    });
  }
}
