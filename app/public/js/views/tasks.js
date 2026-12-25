import { api } from "../api.js";
import { esc, hashQuery, toast, TEMA_NAVN, fmtDate, barClass } from "../util.js";
import { I } from "../icons.js";

export const GEN_KINDS = [
  ["begrep", "Begreper", "Oppgave 1: fem tilfeldige begreper"],
  ["kalib", "4–20 mA og kalibrering", "Range/Span/Zero, signal, avvik, RSS"],
  ["niva", "Nivå og trykk", "ρgh, d/p-celle, under zero, metoder"],
  ["temp", "Temperatur", "Pt100 i kelvin, negativ zero, 2-leder"],
  ["strom", "Gjennomstrømning", "q = A·v, Reynolds, Bernoulli, målere"],
  ["tank", "Tank-case", "Oppgave 3 med fallgruver"],
];

export default async function tasks(view) {
  const q = hashQuery();
  if (q.get("gen")) {
    const t = await api("/tasks/generate", { body: { kind: q.get("gen") } });
    location.replace(`#/oppgave/${encodeURIComponent(t.id)}`);
    return;
  }
  const [data, plan] = await Promise.all([api("/tasks"), api("/plan")]);
  const best = data.best;
  const row = (t) => {
    const b = best[t.id];
    return `<a class="item" href="#/oppgave/${encodeURIComponent(t.id)}">
      <div class="grow"><div>${esc(t.tittel)}</div><div class="meta">${t.antall} deloppgaver · ${t.maks} p · ${(t.tema || []).map((x) => TEMA_NAVN[x] || x).join(", ")}</div></div>
      ${b != null ? `<span class="pill ${barClass(b)}">${b} %</span>` : ""}<span class="chev">${I.chevron}</span></a>`;
  };
  view.innerHTML = `
    <div class="eyebrow">Oppgavebank</div>
    <h1 class="title">Oppgaver</h1>
    <p class="lead">Løs for hånd i skrivefeltet og trykk «Les og rett». Hint kommer i trinn: hint 1 → hint 2 → fasit.</p>

    ${plan.repetisjon.length ? `<section ${q.get("rep") ? 'style="outline:1px solid var(--accent);border-radius:14px;padding:12px"' : ""}>
      <div class="eyebrow" style="margin-bottom:10px">Repeter – disse gikk under 70 %</div>
      <div class="list">${plan.repetisjon.map((r) => `<a class="item" href="#/oppgave/${encodeURIComponent(r.taskId)}" data-gen="${r.gen || ""}"><div class="grow"><div>${esc(r.tittel)}</div><div class="meta">${r.pct} % · ${fmtDate(r.date)}${r.gen ? " · får nye tall" : ""}</div></div><span class="chev">${I.chevron}</span></a>`).join("")}</div>
    </section>` : ""}

    <section>
      <div class="eyebrow" style="margin-bottom:10px">Nye varianter – andre tall hver gang</div>
      <div class="grid c3">${GEN_KINDS.map(([k, n, d]) => `<button class="card" style="text-align:left;cursor:pointer" data-kind="${k}"><div class="row between"><span>${n}</span>${I.plus}</div><div class="muted small" style="margin-top:4px">${d}</div></button>`).join("")}</div>
    </section>

    ${data.exams.map((e) => `<section><div class="section-head"><div class="eyebrow">${esc(e.tittel)}</div><a class="btn small" href="#/prove?start=${e.id}">${I.exam} Ta hele prøven</a></div><div class="list">${e.oppgaver.map(row).join("")}</div></section>`).join("")}

    ${data.generated.length ? `<section><div class="eyebrow" style="margin-bottom:10px">Dine genererte oppgaver</div><div class="list">${data.generated.map(row).join("")}</div></section>` : ""}`;

  view.querySelectorAll("[data-kind]").forEach((b) => b.addEventListener("click", async () => {
    b.disabled = true;
    try {
      const t = await api("/tasks/generate", { body: { kind: b.dataset.kind } });
      location.hash = `#/oppgave/${encodeURIComponent(t.id)}`;
    } catch (e) { toast(e.message, true); b.disabled = false; }
  }));
  view.querySelectorAll("[data-gen]").forEach((a) => a.addEventListener("click", async (e) => {
    if (!a.dataset.gen) return;
    e.preventDefault();
    const t = await api("/tasks/generate", { body: { kind: a.dataset.gen } });
    location.hash = `#/oppgave/${encodeURIComponent(t.id)}`;
  }));
}
