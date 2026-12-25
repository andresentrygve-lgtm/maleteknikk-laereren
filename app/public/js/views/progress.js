// Fremgang per tema + 3-ukers studieplan.
import { api } from "../api.js";
import { esc, todayStr, fmtDate, barClass, toast } from "../util.js";
import { itemHtml } from "./home.js";

export default async function progressView(view) {
  const today = todayStr();
  const [prog, plan] = await Promise.all([api("/progress"), api(`/plan?today=${today}`)]);
  const known = prog.tema.filter((x) => x.mastery != null);
  const overall = known.length ? Math.round(known.reduce((s, x) => s + x.mastery, 0) / prog.tema.length) : 0;
  const lastExam = prog.exams.at(-1);
  const done = plan.days.reduce((s, d) => s + d.items.filter((i) => i.done).length, 0);
  const total = plan.days.reduce((s, d) => s + d.items.length, 0);

  view.innerHTML = `
    <div class="eyebrow">Fremgang</div>
    <h1 class="title">Hvor står du?</h1>
    <div class="hero" style="grid-template-columns:auto 1fr;align-items:center">
      <div class="ring" style="--p:${overall}"><div><div><div class="mid">${overall}%</div><div class="eyebrow">samlet</div></div></div></div>
      <div class="grid c3">
        <div><div class="eyebrow">Besvarelser</div><div class="mid">${prog.attempts}</div></div>
        <div><div class="eyebrow">Siste prøve</div><div class="mid ${lastExam ? (lastExam.pct >= 40 ? "ok" : "bad") : ""}">${lastExam ? String(lastExam.pct).replace(".", ",") + " %" : "–"}</div></div>
        <div><div class="eyebrow">Planen</div><div class="mid">${done}<span class="muted small"> / ${total}</span></div></div>
      </div>
    </div>
    <section>
      <div class="eyebrow" style="margin-bottom:12px">Per tema</div>
      <div class="list">${prog.tema.map((x) => `
        <div class="item" style="display:grid;grid-template-columns:1fr auto;gap:6px 16px">
          <div><div>${esc(x.navn)} <span class="muted small">${x.kap}</span></div><div class="meta">${x.oppgaver} deloppgaver · oppgaver ${x.pct == null ? "–" : x.pct + " %"} · kort ${x.kortPct == null ? "–" : x.kortPct + " %"}${x.kortDue ? ` · ${x.kortDue} kort forfalt` : ""}</div></div>
          <div class="mid" style="text-align:right">${x.mastery == null ? "–" : x.mastery + "%"}</div>
          <div class="bar ${barClass(x.mastery)}" style="grid-column:1/-1"><i style="width:${x.mastery || 0}%"></i></div>
        </div>`).join("")}</div>
      <p class="tiny muted">Mestring = 75 % oppgaver (nyeste teller mest) + 25 % flashcards.</p>
    </section>
    ${prog.exams.length ? `<section><div class="eyebrow" style="margin-bottom:10px">Prøver</div><div class="list">${prog.exams.map((e) => `<a class="item" href="#/prove/${e.id}"><div class="grow">${esc(e.tittel)}<div class="meta">${fmtDate(e.date)}</div></div><span class="pill ${e.pct >= 40 ? "ok" : "bad"}">${String(e.pct).replace(".", ",")} %</span></a>`).join("")}</div></section>` : ""}
    <section id="plan">
      <div class="section-head"><div><div class="eyebrow">Studieplan</div><h2 style="margin-top:4px">${plan.days.length} dager til ${fmtDate(plan.exam, { day: "numeric", month: "long" })}</h2></div><button class="btn small" data-reset>Start planen på nytt i dag</button></div>
      <p class="muted small">Planen følger kap. 7–11 og prøvemønsteret. Repetisjonsdagene henter automatisk oppgavene du bommet på.</p>
      ${plan.days.map((d) => `
        <div class="day ${d.date === today ? "today" : d.date < today ? "past" : ""}">
          <div class="d"><div class="n">${d.dag}</div><div class="tiny muted">${fmtDate(d.date)}</div></div>
          <div><div style="margin-bottom:4px">${esc(d.tittel)}</div>${d.items.map(itemHtml).join("")}</div>
        </div>`).join("")}
    </section>`;

  view.querySelectorAll(".check").forEach((el) => el.addEventListener("click", async (e) => {
    if (e.target.closest("a")) return;
    const on = !el.classList.contains("done");
    el.classList.toggle("done", on);
    await api("/plan/done", { body: { itemId: el.dataset.id, done: on } }).catch((er) => toast(er.message, true));
  }));
  view.querySelector("[data-reset]").addEventListener("click", async () => {
    if (!confirm("Starte studieplanen på nytt fra i dag? Avkrysningene nullstilles (fremgangen beholdes).")) return;
    await api("/plan/reset", { body: {} });
    progressView(view);
  });
  if (location.hash.startsWith("#/plan")) setTimeout(() => (view.querySelector(".day.today") || view.querySelector("#plan")).scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}
