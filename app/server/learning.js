// Flashcards (Leitner-bokser), studieplan og fremgang per tema.
import { BEGREP_FASIT, BANK_TASKS, EXAMS } from "./tasks/bank.js";
import { loadKnowledge } from "./knowledge.js";
import { METODER } from "./tasks/generators.js";
import { getDb, save } from "./store.js";

const t = String.raw;

export const TEMA = {
  kalibrering: "Nøyaktighet og kalibrering",
  kommunikasjon: "HART og signaler",
  trykk: "Trykk",
  niva: "Nivå",
  temperatur: "Temperatur",
  stromning: "Gjennomstrømning",
  tank: "Tank-case",
};
export const TEMA_KAP = { kalibrering: "kap. 7", kommunikasjon: "kap. 5–6", trykk: "kap. 8", niva: "kap. 9", temperatur: "kap. 10", stromning: "kap. 11", tank: "oppg. 3" };

// ---------------- Flashcards ----------------
const b = (id, tema, front, back) => ({ id, tema, front, back });
export const CARDS = [
  b("hart", "kommunikasjon", "Hva er HART-protokollen?", BEGREP_FASIT.hart),
  b("std", "kommunikasjon", "Hvilke standardsignaler brukes, og hvorfor starter strømsignalet på 4 mA?", t`4–20 mA (strøm) og 0,2–1 bar (pneumatisk). 4 mA er «levende null»: 0 mA betyr brudd/feil, så du kan skille brudd fra 0 % måling. Strøm påvirkes ikke av ledningsmotstand og støy som spenning.`),
  b("dodtid", "temperatur", "Hva er dødtid – og hva er forskjellen fra tidskonstant?", BEGREP_FASIT.dodtid),
  b("hysterese", "kalibrering", "Hva er hysterese?", BEGREP_FASIT.hysterese),
  b("sporbarhet", "kalibrering", "Hva er sporbarhet?", BEGREP_FASIT.sporbarhet),
  b("kalib", "kalibrering", "Kalibrering vs. justering?", BEGREP_FASIT.kalibrering),
  b("noy", "kalibrering", "Hva er målenøyaktighet, og hvordan regnes den?", BEGREP_FASIT.noyaktighet),
  b("range", "kalibrering", "Range – lærerens definisjon?", BEGREP_FASIT.range),
  b("span", "kalibrering", "Span – lærerens definisjon?", BEGREP_FASIT.span),
  b("zero", "kalibrering", "Zero – lærerens definisjon?", BEGREP_FASIT.zero),
  b("omfang", "kalibrering", "Måleområde vs. måleomfang?", t`**Måleområde** = fra–til (15–35 bar). **Måleomfang** = Span − Zero = størrelsen (20 bar). Negativ zero: $250 - (-20) = 270$.`),
  b("opplosning", "kalibrering", "Hva er oppløsning?", BEGREP_FASIT.opplosning),
  b("formel", "kalibrering", "Formelen for utgangssignal – skriv den og et eksempel.", t`$$I = \frac{\text{Signalomfang}}{\text{Måleomfang}}(\text{Målt} - \text{Zero}) + 4$$ 15–35 bar, 28 bar: $\frac{16}{20}(28-15)+4 = 14{,}4$ mA.`),
  b("snudd", "kalibrering", "Finn målt verdi fra mA – formelen?", t`$$\text{Målt} = \frac{(I - 4)\cdot\text{måleomfang}}{16} + \text{Zero}$$ 15–35 bar viser 12 mA: $(12-4)\cdot 20/16 + 15 = 25$ bar.`),
  b("rss", "kalibrering", "Total målefeil (RSS)?", t`$e_{tot} = \sqrt{e_1^2 + e_2^2 + e_3^2}$. Eks.: 0,1 / 0,2 / 0,05 % → ±0,23 %.`),
  b("abs", "trykk", "Absolutttrykk?", BEGREP_FASIT.absolutt),
  b("over", "trykk", "Overtrykk?", BEGREP_FASIT.overtrykk),
  b("under", "trykk", "Undertrykk?", BEGREP_FASIT.undertrykk),
  b("diff", "trykk", "Differansetrykk?", BEGREP_FASIT.differansetrykk),
  b("enheter", "trykk", "1 bar = ? Pa. 1 atm = ? bar. 10 m vann ≈ ?", t`1 bar = 100 000 Pa. 1 atm = 1,013 bar = 760 mmHg. 1 psi = 6895 Pa. 10 m vann ≈ 1 bar.`),
  b("dpcelle", "trykk", "D/p-celle: oppbygning og 3-ventils manifold (idriftsetting)?", t`HP og LP mot hver sin side av en målemembran (silikonolje, isolasjonsmembraner), $\Delta p = p_1 - p_2$ → 4–20 mA. Manifold: HP, LP og utjevning. Inn: 1) utjevning åpen, 2) åpne HP, 3) steng utjevning, 4) åpne LP.`),
  b("hydro", "niva", "Hydrostatisk trykk – definisjon og formel?", t`Trykket fra væske i ro pga. tyngden over målepunktet. $p = \rho g h$, uavhengig av tankens form. $h = p/(\rho g)$.`),
  b("underzero", "niva", "d/p-celle montert UNDER zero – hva må gjøres?", t`Ekstra væskesøyle $h_0$ over cellen når tanken er tom → **nullpunktforskyvning (zero-suppression)**: $\Delta p = \rho g h_0$ skal gi 4 mA. Over zero: kan ikke måle under tilkoblingen. Vått LP-ben må også kompenseres.`),
  b("nivtrykk", "niva", "Forskjellen på nivå- og trykkmåling?", t`Trykk = kraft per areal i et punkt (Pa). Nivå = hvor høyt mediet står (m, %). Nivå via trykk krever kjent tetthet: $h = p/(\rho g)$.`),
  b("silo", "niva", "Nivå i silo med mel/pulver – hvilken metode?", t`**Veiing** (veieceller) eller **radar**. Ikke ultralyd (støv demper lyden), ikke hydrostatisk/boblerør (virker ikke på pulver).`),
  ...["hydrostatisk", "boblerør", "ultralyd", "radar", "kapasitiv", "veiing"].map((k) => b("m-" + k, "niva", `Metode: ${METODER[k].navn} – de 6 punktene?`, METODER[k].fasit)),
  b("skala", "temperatur", "°C ↔ K?", t`$T(\text{K}) = t(^\circ\text{C}) + 273$. 0 K = −273 °C. En endring på 1 °C = 1 K. Eks.: 323 K = 50 °C.`),
  b("pt100f", "temperatur", "Pt100-formelen og α?", t`$R_t = R_0(1 + \alpha t + \beta t^2)$, $R_0 = 100\ \Omega$. α: 3,8 / 3,85 / 3,91·10⁻³ (bruk arket, skriv hvilken). $\beta = -5{,}775\cdot10^{-7}$. 100 °C → 138,5 Ω.`),
  b("leder", "temperatur", "2-, 3- og 4-lederkobling?", t`2-leder: måler $R_{Pt} + 2R_L$ → for høy temp. 3-leder: tredje leder kompenserer ledningsmotstanden (vanligst). 4-leder: strøm i to, spenning i to → ingen påvirkning (mest nøyaktig).`),
  b("lomme", "temperatur", "Beskyttelsesrør (lomme) – fordel og ulempe?", t`+ beskytter mot trykk/strømning/korrosjon, føleren kan byttes uten stopp. − tregere måling (termisk treghet). τ = tid til 63 %.`),
  b("ir", "temperatur", "IR-måling og emissivitet?", t`Måler varmestråling fra overflaten. Emissiviteten må stilles riktig (blank metall stråler lite → feil). + berøringsfri, rask. − bare overflate, damp/støv.`),
  ...["pt100", "termoelement"].map((k) => b("m-" + k, "temperatur", `Metode: ${METODER[k].navn} – de 6 punktene?`, METODER[k].fasit)),
  b("re", "stromning", "Reynolds tall – formel og grenser?", BEGREP_FASIT.reynolds),
  b("qav", "stromning", "Volumstrøm, massestrøm og fylletid?", t`$\dot{q} = A v$, $A = \pi d^2/4$. $\dot{m} = \dot{q}\rho$. $t = V/\dot{q}$. Husk mm → m.`),
  b("bern", "stromning", "Bernoulli og kontinuitet?", t`$d_1^2 v_1 = d_2^2 v_2$. $p_1 + \tfrac12\rho v_1^2 = p_2 + \tfrac12\rho v_2^2$. Høyere fart → lavere statisk trykk. Halv diameter = 4× fart.`),
  b("kvad", "stromning", "Hvorfor er måleskive «kvadratisk»?", t`$\dot{q} = k\sqrt{\Delta p}$. Dobbel strømning = 4× Δp. 50 % strømning gir bare 25 % Δp → unøyaktig ved lav strømning.`),
  b("seig", "stromning", "Strømningsmåler for seig væske?", t`**Coriolis** (uavhengig av viskositet), magnetisk hvis ledende. Ikke turbin/vortex (laminær strømning, lavt Re).`),
  ...["maleskive", "magnetisk", "vortex", "coriolis", "ultralydstrom"].map((k) => b("m-" + k, "stromning", `Metode: ${METODER[k].navn} – de 6 punktene?`, METODER[k].fasit)),
  b("f-kgl", "tank", "Fallgruve: tetthet i kg/l?", t`× 1000 → kg/m³. 1,42 kg/l = 1420 kg/m³.`),
  b("f-maks", "tank", "Fallgruve: «skal ikke fylles mer enn 500 mm fra toppen»?", t`$h_{maks} = H - 0{,}5$ m. $V = A \cdot h_{maks}$ – ikke hele tanken.`),
  b("f-lure", "tank", "Fallgruve: tetthet oppgitt i en tømmetid-oppgave?", t`Lurefelle: tiden avhenger bare av volum og volumstrøm, $t = V/\dot{q}$. Tettheten brukes ikke.`),
  b("f-varme", "tank", "Væske varmes opp og tettheten synker – nytt volum?", t`Massen er den samme: $V_2 = V_1 \cdot \rho_1/\rho_2$.`),
  b("f-bland", "tank", "Tetthet i blanding – to måter?", t`Med masser: $\rho = \frac{m_1 + m_2}{V_1 + V_2}$. Med volumandeler: $\rho = a_1\rho_1 + a_2\rho_2$ (andelene summerer til 1, f.eks. 18 % luft).`),
  b("forrigling", "niva", "Hva er forrigling? Gi to eksempler.", t`Betingelse i styringen som hindrer/stopper en handling når det ikke er trygt. Pumpe stopper ved lavt nivå (LSL, tørrkjøringsvern). Innløpsventil stenges ved høyt nivå (LSH). Feilsikker: NC-kontakt, brudd gir stopp.`),
];

const INTERVAL = [0, 1, 2, 4, 7, 14]; // dager per boks
const dayMs = 86400000;
const todayStr = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return todayStr(d); };

export function cardsWithState(today = todayStr()) {
  const st = getDb().flashcards;
  return CARDS.map((c) => {
    const s = st[c.id] || { box: 0, due: today, seen: 0, right: 0, wrong: 0 };
    return { ...c, ...s, isDue: s.due <= today };
  });
}

export function rateCard(id, rating, today = todayStr()) {
  const db = getDb();
  const s = db.flashcards[id] || { box: 0, due: today, seen: 0, right: 0, wrong: 0 };
  s.seen++;
  if (rating === "kunne") { s.box = Math.min(s.box + 1, INTERVAL.length - 1); s.right++; }
  else if (rating === "usikker") { s.box = Math.max(1, s.box); }
  else { s.box = 0; s.wrong++; }
  s.due = rating === "ikke" ? today : addDays(today, Math.max(1, INTERVAL[s.box]));
  s.last = rating;
  db.flashcards[id] = s;
  save();
  return s;
}

// ---------------- Fremgang ----------------
export function progress() {
  const db = getDb();
  const out = {};
  for (const k of Object.keys(TEMA)) out[k] = { tema: k, navn: TEMA[k], kap: TEMA_KAP[k], oppgaver: 0, pct: null, kortPct: null, mastery: null };
  // Deloppgaver per tema, nyeste veier mest
  const per = {};
  for (const a of db.attempts) {
    for (const d of a.deler || []) {
      if (!d.tema || !out[d.tema] || !d.maks) continue;
      (per[d.tema] ||= []).push({ date: a.date, pct: d.poeng / d.maks });
    }
  }
  for (const [k, arr] of Object.entries(per)) {
    arr.sort((x, y) => x.date.localeCompare(y.date));
    const last = arr.slice(-12);
    let w = 0, s = 0;
    last.forEach((x, i) => { const wi = 1 + i * 0.25; w += wi; s += wi * x.pct; });
    out[k].oppgaver = arr.length;
    out[k].pct = Math.round((s / w) * 100);
  }
  const cards = cardsWithState();
  for (const k of Object.keys(TEMA)) {
    const cs = cards.filter((c) => c.tema === k);
    if (!cs.length) continue;
    const seen = cs.filter((c) => c.seen > 0);
    if (seen.length) out[k].kortPct = Math.round((cs.reduce((s, c) => s + Math.min(c.box, 4) / 4, 0) / cs.length) * 100);
    out[k].kort = cs.length;
    out[k].kortDue = cs.filter((c) => c.isDue).length;
  }
  for (const v of Object.values(out)) {
    if (v.pct != null && v.kortPct != null) v.mastery = Math.round(0.75 * v.pct + 0.25 * v.kortPct);
    else v.mastery = v.pct ?? (v.kortPct != null ? Math.round(v.kortPct * 0.6) : null);
  }
  const exams = db.exams.filter((e) => e.result).map((e) => ({ id: e.id, tittel: e.tittel, date: e.finished, pct: e.result.pct }));
  return { tema: Object.values(out), exams, attempts: db.attempts.length };
}

// Deloppgaver/oppgaver som bør repeteres: siste forsøk < 70 % og minst 1 dag siden (eller 3 dager ved 50–70 %).
export function dueRepetitions(today = todayStr()) {
  const db = getDb();
  const latest = {};
  for (const a of db.attempts) {
    const key = a.gen ? `gen:${a.gen}` : a.taskId;
    if (!latest[key] || latest[key].date < a.date) latest[key] = a;
  }
  const out = [];
  for (const a of Object.values(latest)) {
    if (!a.maks) continue;
    const pct = a.poeng / a.maks;
    if (pct >= 0.7) continue;
    const wait = pct < 0.5 ? 1 : 3;
    if (addDays(a.date.slice(0, 10), wait) <= today) {
      out.push({ taskId: a.taskId, gen: a.gen || null, tittel: a.tittel, pct: Math.round(pct * 100), date: a.date, tema: a.tema });
    }
  }
  return out.sort((x, y) => x.pct - y.pct).slice(0, 4);
}

// ---------------- Studieplan ----------------
// Mal: rekkefølgen temaene øves i. Fordeles på dagene fram til prøven.
const PLAN_TEMPLATE = [
  { tittel: "4–20 mA, Range/Span/Zero", tema: "kalibrering", les: ["03_begreper.md", "Range, Span og Zero"], oppgave: { taskId: "BAN-2" }, gen: "kalib" },
  { tittel: "Kalibrering, hysterese, sporbarhet, nøyaktighet", tema: "kalibrering", les: ["05_temperatur_kalibrering.md", "8. Kalibrering og justering"], oppgave: { taskId: "BAN-1" } },
  { tittel: "HART, standardsignaler og begreper", tema: "kommunikasjon", les: ["03_begreper.md", "HART-protokoll"], oppgave: { taskId: "A-1" } },
  { tittel: "Trykk: p = F/A, enheter, trykktyper", tema: "trykk", les: ["06_gjennomstromning_trykk.md", "9. Trykkenheter og referanser"], oppgave: { taskId: "C-1" } },
  { tittel: "D/p-cellen og hydrostatisk trykk", tema: "trykk", les: ["02_formelsamling_forklart.md", "D/p-celle (differansetrykkcelle)"], oppgave: { taskId: "A-2" } },
  { tittel: "Nivå: hydrostatisk, boblerør, under zero", tema: "niva", les: ["04_nivamaling_A4.md", "1. Hydrostatisk"], gen: "niva" },
  { tittel: "Nivå: radar, ultralyd, kapasitiv, veiing", tema: "niva", les: ["01_nivamaling_metoder.md", "Radar"], oppgave: { taskId: "B-2" } },
  { tittel: "Prøve A på tid", tema: "niva", prove: "A" },
  { tittel: "Repetisjon av det du bommet på", tema: null, rep: true, gen: "begrep" },
  { tittel: "Temperatur: skalaer, Pt100, 2/3/4-leder", tema: "temperatur", les: ["05_temperatur_kalibrering.md", "3. Pt100 (resistanstermometer)"], gen: "temp" },
  { tittel: "Termoelement, lomme, dødtid, IR", tema: "temperatur", les: ["05_temperatur_kalibrering.md", "2. Termoelement"], oppgave: { taskId: "C-2" } },
  { tittel: "Prøve C på tid", tema: "temperatur", prove: "C" },
  { tittel: "Strømning: q = A·v, ṁ, Reynolds, Bernoulli", tema: "stromning", les: ["02_formelsamling_forklart.md", "4. Strømning"], gen: "strom" },
  { tittel: "Strømningsmålere: måleskive, magnetisk, vortex, coriolis", tema: "stromning", les: ["06_gjennomstromning_trykk.md", "5. Coriolis (massestrøm)"], gen: "strom" },
  { tittel: "Tank-case: volum, fylle-/tømmetid, tetthet", tema: "tank", les: ["07_sluttprover_losninger.md", "Oppgave 3 – melassetanken"], oppgave: { taskId: "A-3" }, gen: "tank" },
  { tittel: "Prøve B på tid", tema: "tank", prove: "B" },
  { tittel: "Repetisjon av svake temaer", tema: null, rep: true, gen: "tank" },
  { tittel: "Prøve 2 BAN 25 på tid", tema: "kalibrering", prove: "BAN" },
  { tittel: "Ny prøve med nye tall + svake temaer", tema: null, prove: "gen", rep: true },
  { tittel: "Lett repetisjon: flashcards og formelark", tema: null, rep: true, lett: true },
];

// Generator per tema, brukt når en sluttprøveoppgave ikke finnes (delingsversjonen)
const GEN_FOR_TEMA = { kalibrering: "kalib", kommunikasjon: "begrep", trykk: "niva", niva: "niva", temperatur: "temp", stromning: "strom", tank: "tank" };

function buildDay(tpl, date, idx) {
  const items = [];
  const id = (k) => `${date}:${k}`;
  const files = loadKnowledge().files;
  const hasTask = tpl.oppgave && BANK_TASKS.some((t) => t.id === tpl.oppgave.taskId);
  const hasExam = tpl.prove && (tpl.prove === "gen" || EXAMS.some((e) => e.id === tpl.prove));
  // Uten sluttprøvene: bytt til en generert oppgave / prøve med nye tall
  if (tpl.oppgave && !hasTask && !tpl.gen) tpl = { ...tpl, gen: GEN_FOR_TEMA[tpl.tema] || "begrep" };
  if (tpl.prove && !hasExam) tpl = { ...tpl, prove: "gen", tittel: "Hel prøve med nye tall på tid" };
  if (tpl.les && !files.includes(tpl.les[0])) tpl = { ...tpl, les: null };
  if (tpl.les) items.push({ id: id("les"), type: "les", tekst: `Les: ${tpl.les[1]}`, file: tpl.les[0], anchor: tpl.les[1] });
  items.push({ id: id("kort"), type: "kort", tekst: tpl.tema ? `Flashcards: ${TEMA[tpl.tema]}` : "Flashcards: alle som er forfalt", tema: tpl.tema });
  if (tpl.oppgave && hasTask) items.push({ id: id("oppg"), type: "oppgave", tekst: "Løs oppgaven for hånd og trykk «Les og rett»", taskId: tpl.oppgave.taskId });
  if (tpl.gen) items.push({ id: id("gen"), type: "gen", tekst: "Ny variant med andre tall", gen: tpl.gen });
  if (tpl.prove) items.push({ id: id("prove"), type: "prove", tekst: tpl.prove === "gen" ? "Hel prøve med nye tall på tid" : `Hel prøve ${tpl.prove} på tid`, examId: tpl.prove });
  if (tpl.rep) items.push({ id: id("rep"), type: "rep", tekst: "Repeter oppgavene du bommet på" });
  if (tpl.lett) items.push({ id: id("formel"), type: "formel", tekst: "Skriv formelarket ditt for hånd én gang" });
  return { date, dag: idx + 1, tittel: tpl.tittel, tema: tpl.tema, items };
}

export function plan(today = todayStr()) {
  const db = getDb();
  const exam = db.settings.examDate || "2027-01-13";
  if (!db.plan.start || db.plan.start > today) { db.plan.start = today; save(); }
  const start = db.plan.start;
  const days = Math.max(1, Math.round((new Date(exam + "T12:00:00") - new Date(start + "T12:00:00")) / dayMs));
  // Velg malpunkter jevnt fordelt hvis det er færre dager enn i malen; gjenta repetisjon hvis flere.
  const out = [];
  for (let i = 0; i < days; i++) {
    const date = addDays(start, i);
    let tpl;
    if (days <= PLAN_TEMPLATE.length) {
      const j = days === 1 ? PLAN_TEMPLATE.length - 1 : Math.round((i * (PLAN_TEMPLATE.length - 1)) / (days - 1));
      tpl = PLAN_TEMPLATE[j];
    } else {
      tpl = i < PLAN_TEMPLATE.length - 1 ? PLAN_TEMPLATE[i] : i === days - 1 ? PLAN_TEMPLATE.at(-1) : { tittel: "Repetisjon og ny prøve", tema: null, rep: true, prove: "gen" };
    }
    const d = buildDay(tpl, date, i);
    const done = db.plan.done[date] || [];
    d.items.forEach((it) => (it.done = done.includes(it.id)));
    out.push(d);
  }
  return { start, exam, today, daysLeft: Math.round((new Date(exam + "T12:00:00") - new Date(today + "T12:00:00")) / dayMs), days: out };
}

export function markPlan(itemId, done) {
  const db = getDb();
  const date = itemId.split(":")[0];
  const arr = new Set(db.plan.done[date] || []);
  done ? arr.add(itemId) : arr.delete(itemId);
  db.plan.done[date] = [...arr];
  save();
}

export { todayStr };
