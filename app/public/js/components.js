// Felles visningskomponenter: retting, oppgavetekst, deloppgaver.
import { md, mdInline } from "./render.js";
import { esc, kr, barClass } from "./util.js";

const MARK = { ok: ["✓", "ok"], feil: ["✗", "bad"], mangler: ["○", "warn"], merknad: ["!", "accent"] };
const STATUS = { riktig: ["Riktig", "ok"], delvis: ["Delvis", "warn"], feil: ["Feil", "bad"], mangler: ["Mangler", "bad"] };
const SIX = { ok: ["Med", "ok"], svak: ["Svak", "warn"], mangler: ["Mangler", "bad"] };

export function costLine(costs) {
  const list = costs.filter(Boolean);
  if (!list.length) return "";
  if (list.some((c) => c.demo)) return `<div class="cost">Demo-modus – ingen kostnad</div>`;
  const sum = list.reduce((s, c) => s + (c.nok || 0), 0);
  const tok = list.reduce((s, c) => s + (c.tokens?.cacheLes || 0), 0);
  return `<div class="cost">Kostnad: ${kr(sum)}${list.length > 1 ? ` (${list.map((c) => kr(c.nok)).join(" + ")})` : ""}${tok ? ` · ${Math.round(tok / 1000)}k tokens fra cache` : ""}</div>`;
}

export function gradeHtml(g, { poeng, maks } = {}) {
  poeng ??= g.poeng; maks ??= g.maks;
  const p = maks ? Math.round((poeng / maks) * 100) : 0;
  const deler = g.deler.map((d) => {
    const [st, cls] = STATUS[d.status] || ["", ""];
    return `<div class="card">
      <div class="row between"><div class="row"><span class="mid accent">${esc(d.id)})</span><span>${mdInline(d.tittel || "")}</span></div>
      <div class="row"><span class="pill ${cls}">${st}</span><span class="mid">${fmt(d.poeng)}<span class="muted small"> / ${fmt(d.maks)}</span></span></div></div>
      ${d.steg?.length ? `<ul class="steg">${d.steg.map((s) => { const [m, c] = MARK[s.status] || ["·", ""]; return `<li><span class="mk ${c}">${m}</span><span class="md">${mdInline(s.tekst)}</span></li>`; }).join("")}</ul>` : ""}
      ${d.kommentar ? `<div class="md small muted" style="margin-top:10px">${md(d.kommentar)}</div>` : ""}
    </div>`;
  }).join("");
  const six = g.seks_punkter?.length ? `<section><div class="eyebrow">Tegn og forklar – de 6 punktene</div><div class="six" style="margin-top:10px">${g.seks_punkter.map((s) => { const [t, c] = SIX[s.status] || ["", ""]; return `<div><div class="h ${c}">${t}</div><div>${esc(s.punkt)}</div>${s.kommentar ? `<div class="muted tiny md">${mdInline(s.kommentar)}</div>` : ""}</div>`; }).join("")}</div></section>` : "";
  const fall = g.fallgruver?.length ? `<section><div class="eyebrow">Fallgruver</div><ul class="md">${g.fallgruver.map((f) => `<li>${mdInline(f)}</li>`).join("")}</ul></section>` : "";
  return `
    <div class="row between" style="align-items:flex-end;margin-bottom:18px">
      <div><div class="eyebrow">Resultat</div><div class="score"><span class="big">${fmt(poeng)}</span><span class="mid muted">/ ${fmt(maks)}</span></div></div>
      <div style="min-width:160px;flex:1;max-width:320px"><div class="row between small"><span class="muted">Andel</span><span>${p} %</span></div><div class="bar ${barClass(p)}"><i style="width:${p}%"></i></div></div>
    </div>
    <div class="md" style="margin-bottom:18px">${md(g.oppsummering)}</div>
    ${deler}
    ${six ? `<div style="margin-top:20px">${six}</div>` : ""}
    ${fall ? `<div style="margin-top:20px">${fall}</div>` : ""}
    ${g.neste_steg ? `<div class="card flat" style="margin-top:20px"><div class="eyebrow accent">Neste steg</div><div class="md" style="margin-top:6px">${md(g.neste_steg)}</div></div>` : ""}`;
}

const fmt = (x) => String(Math.round(Number(x) * 10) / 10).replace(".", ",");

export function taskHeader(task) {
  return `<div class="eyebrow">${esc(task.kilde)} · ${task.type === "begreper" ? "Oppgave 1 – begreper" : task.type === "tank" ? "Oppgave 3 – tank-case" : "Oppgave 2 – i dybden"}</div>
    <h1 class="title">${esc(task.tittel)}</h1>
    ${task.intro ? `<div class="md" style="margin:12px 0 4px">${md(task.intro)}</div>` : ""}`;
}

export function questionHtml(task, delIds) {
  const deler = task.deler.filter((d) => !delIds?.length || delIds.includes(d.id));
  return `<div class="md"><strong>${esc(task.tittel)}</strong>${task.intro ? md(task.intro) : ""}${deler.map((d) => `<p><strong class="accent">${d.id})</strong> ${mdInline(d.tekst)} <span class="muted small">(${d.maks} p)</span></p>`).join("")}</div>`;
}
