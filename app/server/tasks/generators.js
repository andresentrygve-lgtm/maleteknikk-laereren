// Lager nye oppgaver i samme stil som sluttprøvene, med andre tall og måletyper.
// Alt regnes ut her, så fasiten er alltid riktig. Samme seed gir samme oppgave.
import { BEGREP_FASIT } from "./bank.js";

const t = String.raw;
const G = 9.81;
const PI = Math.PI;

// ---------- hjelpere ----------
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const range = (r, a, b, step) => a + Math.floor(r() * (Math.round((b - a) / step) + 1)) * step;
const shuffle = (r, arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Norsk tallformat for LaTeX: desimalkomma og tynt mellomrom som tusenskille.
export function n(x, dec = 2) {
  if (!isFinite(x)) return "?";
  let s = Math.abs(x).toFixed(dec);
  if (dec > 0) s = s.replace(/\.?0+$/, "");
  let [i, d] = s.split(".");
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  return (x < 0 ? "-" : "") + i + (d ? "{,}" + d : "");
}
// Vanlig tekst (uten LaTeX)
const nt = (x, dec = 2) => n(x, dec).replace(/\\,/g, " ").replace("{,}", ",");
const sci = (x, dec = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); const m = x / 10 ** e; return `${n(m, dec)} \\cdot 10^{${e}}`; };
const area = (dm) => (PI * dm * dm) / 4;
const minsek = (s) => { const m = Math.floor(s / 60); const r = Math.round(s - m * 60); return r === 60 ? `${m + 1}\\ \\text{min}` : `${m}\\ \\text{min}\\ ${r}\\ \\text{s}`; };

const SEKS = "Tegn og forklar (6 punkter: navn · grunnleggende virkemåte · hvordan metoden fungerer · instrumenter/komponenter · plassering · fordeler/ulemper).";

// ---------- målemetoder (kort fasit til «tegn og forklar») ----------
export const METODER = {
  hydrostatisk: { navn: "hydrostatisk nivåmåling (trykktransmitter / d/p-celle)", tema: "niva",
    fasit: t`Membran i transmitteren bøyes av væsketrykket → 4–20 mA. $h = p/(\rho g)$; lukket tank: d/p-celle med HP i bunn og LP i topp, $h = (p_h - p_l)/(\rho g)$. Komponenter: PT eller d/p-celle, 3-ventils manifold, impulsrør, ev. remote seal. Plassering: på siden nederst (nullpunkt). + enkel, billig, åpen og lukket tank. − avhengig av tetthet, kontakt med mediet, kondens i LP-rør.` },
  boblerør: { navn: "boblerør (indirekte hydrostatisk)", tema: "niva",
    fasit: t`Instrumentluft presses ut nederst i et rør som bobler; lufttrykket = $\rho g h$ ved rørenden → PT måler det. Komponenter: boblerør, instrumentluft, regulator, rotameter, PT. Plassering: rør fra toppen ned til bunnen (= nullpunkt), PT utenfor tanken. + ingen kontakt med mediet, bra for slam/aggressive væsker. − bruker luft hele tiden, avhengig av tetthet, kan tettes.` },
  ultralyd: { navn: "ultralyd nivåmåling", tema: "niva",
    fasit: t`Sensor i toppen sender lydpuls, måler tiden til ekkoet: $h_s = v t / 2$, $h = H - h_s$ ($v \approx 343$ m/s, temperaturkorrigeres). Komponenter: ultralydsensor med innebygd omformer og temperaturføler. Plassering: toppen, unna vegger, innløp og omrører. + berøringsfri, billig, uavhengig av tetthet. − påvirkes av damp, skum, støv, temperatur; dødsone; virker ikke i vakuum.` },
  radar: { navn: "radar nivåmåling", tema: "niva",
    fasit: t`Mikrobølger sendes fra toppen, tiden til ekkoet måles: $a = c t/2$, $h = H - a$ ($c = 3\cdot10^8$ m/s). Guided radar: pulsen følger stav/wire. Komponenter: radartransmitter med horn-/stavantenne, 4–20 mA/HART. Plassering: toppen, rettet ned. + berøringsfri, nøyaktig, tåler trykk, temperatur, damp og vakuum. − dyrere, svakt ekko ved lav ε og skum.` },
  kapasitiv: { navn: "kapasitiv nivåmåling", tema: "niva",
    fasit: t`Målestav og tankvegg danner en kondensator: $C = \varepsilon A / l$. Væske har høyere ε enn luft → høyere nivå gir større C → mer mA. Komponenter: målestav (ofte isolert), ev. referanserør, omformer. Plassering: stav fra toppen eller kort stav på siden (grense). + ingen bevegelige deler, også pulver. − avhengig av ε, belegg gir feil.` },
  veiing: { navn: "veiing med veieceller", tema: "niva",
    fasit: t`Strekklapper i veiecellene endrer resistans ($R = \rho l / A$) under last, Wheatstone-bro → signal. Måler massen direkte, $h = m/(\rho A)$. Komponenter: 3–4 veieceller, summeringsboks, veieforsterker, fleksible rør. Plassering: under tankens bein. + uavhengig av tetthet, skum, damp og tankform. − dyrt, stive rør tar vekt, vind/vibrasjon.` },
  pt100: { navn: "Pt100 (resistanstermometer)", tema: "temperatur",
    fasit: t`Platina øker resistansen med temperaturen, 100 Ω ved 0 °C: $R_t = R_0(1 + \alpha t + \beta t^2)$. Komponenter: element i beskyttelsesrør, 3- eller 4-leder kabel, TT → 4–20 mA. Plassering: der temperaturen er representativ, dekket av mediet. + nøyaktig, stabil, nesten lineær. − maks ca. 600 °C, tregere, ledningsmotstand må kompenseres.` },
  termoelement: { navn: "termoelement", tema: "temperatur",
    fasit: t`To ulike metaller sveiset sammen gir spenning når varmt og kaldt punkt har ulik temperatur (Seebeck), få µV/°C (type K ≈ 41 µV/°C). Kaldpunktkompensering i omformeren, kompensasjonskabel. Typer K, J, T, S. + tåler over 1000 °C, robust, rask, billig. − mindre nøyaktig, liten spenning (støy).` },
  maleskive: { navn: "måleskive med d/p-celle", tema: "stromning",
    fasit: t`Innsnevring → høyere fart → lavere trykk etter skiven (Bernoulli). d/p-celle måler Δp, $\dot{q} = k\sqrt{\Delta p}$ (kvadratisk). Komponenter: skive mellom flenser, impulsrør, 3-ventils manifold, d/p-celle. Plassering: i røret med rette rørstrekk før/etter. + billig, standardisert. − stort permanent trykktap, krever turbulent strømning, unøyaktig ved lav strømning.` },
  magnetisk: { navn: "magnetisk (induktiv) strømningsmåler", tema: "stromning",
    fasit: t`Faradays lov: ledende væske gjennom et magnetfelt induserer spenning $U = B v D$, to elektroder måler U → v → $\dot{q} = A v$. Krav: væsken må være elektrisk ledende og røret fullt. + ingen trykktap, ingen bevegelige deler, tåler slam, lineær. − kun ledende væsker, dyrere.` },
  vortex: { navn: "vortex (virvelmåler)", tema: "stromning",
    fasit: t`Hindring i røret lager virvler som løsner vekselvis (Kármán); frekvensen ∝ hastigheten. Krav: turbulent strømning (høyt Re), rette rørstrekk. + væske, gass og damp, ingen bevegelige deler. − virker ikke ved lav/laminær strømning, ømfintlig for vibrasjon.` },
  coriolis: { navn: "coriolis (massestrømmåler)", tema: "stromning",
    fasit: t`Rørene vibreres; corioliskraften vrir dem når mediet strømmer, faseforskyvningen ∝ massestrømmen ṁ. Måler også tetthet. + svært nøyaktig, uavhengig av viskositet, trykk og temperatur. − dyr, trykktap, vanskelig i store rør.` },
  ultralydstrom: { navn: "ultralyd strømningsmåler (gangtid/doppler)", tema: "stromning",
    fasit: t`Gangtid: lyd sendes skrått med og mot strømmen, tidsforskjellen ∝ hastighet (rene væsker). Doppler: frekvensendring fra partikler (urene væsker). Clamp-on utenpå røret. + ingen trykktap, ingen inngrep. − bobler forstyrrer gangtid, doppler krever partikler.` },
};

function metodeDel(id, key, maks, ekstra = "") {
  const m = METODER[key];
  return { id, tekst: `${SEKS[0].toUpperCase() + SEKS.slice(1).split(" (")[0]}: **${m.navn}**.${ekstra ? " " + ekstra : ""}`, maks, tema: m.tema, tegnOgForklar: true, fasit: m.fasit,
    hint: ["Start med navn og den fysiske virkemåten (hvilket prinsipp?).", "Ta med komponenter, plassering i en skisse og minst to fordeler og to ulemper."] };
}

// ---------- 1) Tank-case ----------
const MEDIER = [
  { navn: "sirup", rho: 1330, egenskap: "seig", maler: "coriolis", hvorfor: "seig væske → lavt Reynolds tall; coriolis er uavhengig av viskositet (magnetisk bare hvis ledende)." },
  { navn: "saltvann", rho: 1025, egenskap: "elektrisk ledende", maler: "magnetisk", hvorfor: "ledende væske → magnetisk måler, ingen trykktap og ingen bevegelige deler." },
  { navn: "fyringsolje", rho: 850, egenskap: "ikke elektrisk ledende, tynn og ren", maler: "coriolis", hvorfor: "olje er ikke ledende → ikke magnetisk. Coriolis (eller ultralyd gangtid/turbin for ren væske)." },
  { navn: "slam fra et renseanlegg", rho: 1150, egenskap: "ledende og urent med partikler", maler: "magnetisk", hvorfor: "urent og ledende → magnetisk tåler slam (doppler-ultralyd er også mulig)." },
  { navn: "glykolblanding", rho: 1060, egenskap: "ren, lav viskositet, turbulent strømning", maler: "vortex", hvorfor: "turbulent, ren væske → vortex (ingen bevegelige deler). Glykol leder dårlig → ikke magnetisk." },
  { navn: "melasse", rho: 1420, egenskap: "svært seig", maler: "coriolis", hvorfor: "svært seig → coriolis. Turbin og vortex virker dårlig ved laminær strømning." },
];

const NIVA_FORHOLD = [
  { tekst: "Tanken er åpen, og væsken har jevn tetthet.", beste: "hydrostatisk", hvorfor: "åpen tank og kjent tetthet → hydrostatisk er enkel og billig (radar går også)." },
  { tekst: "Tanken er lukket, og det dannes damp og litt skum over væsken.", beste: "radar", hvorfor: "damp og skum gjør ultralyd dårlig; radar (gjerne guided) tåler damp. Hydrostatisk krever LP-kompensering og kjent tetthet." },
  { tekst: "Væsken er aggressiv og inneholder slam, og instrumentet bør ikke være i kontakt med den.", beste: "boblerør", hvorfor: "boblerør har ingen instrument i kontakt med mediet og tåler slam (radar er også berøringsfri)." },
  { tekst: "Tettheten varierer mye fra batch til batch.", beste: "radar", hvorfor: "radar og ultralyd er uavhengige av tetthet; hydrostatisk ville vist feil nivå." },
];

export function genTank(seed) {
  const r = rng(seed);
  const med = pick(r, MEDIER);
  const forhold = pick(r, NIVA_FORHOLD);
  const d = pick(r, [1.6, 2, 2.4, 2.5, 3]);
  const H = pick(r, [3, 3.5, 4, 5, 6]);
  const gapMm = range(r, 200, 800, 50);
  const hMax = H - gapMm / 1000;
  const kgL = r() < 0.6;
  const rhoTxt = kgL ? `${n(med.rho / 1000, 3)}\\ \\text{kg/l}` : `${med.rho}\\ \\text{kg/m}^3`;
  const dInn = pick(r, [50, 65, 75, 80, 100]);
  const vInn = range(r, 0.8, 3, 0.1);
  const dUt = pick(r, [80, 100, 125, 150].filter((x) => x >= dInn));
  const vUt = range(r, 1.5, 3.5, 0.1);
  const dRho = range(r, 0.02, 0.05, 0.005);
  const rho2 = Math.round(med.rho * (1 - dRho));
  const vAdd = range(r, 0.5, 2, 0.25);
  const rhoAdd = range(r, 1200, 2600, 100);
  const produktRho = range(r, 0.95, 1.25, 0.01);

  const A = area(d), Vmax = A * hMax;
  const qInn = area(dInn / 1000) * vInn, tInn = Vmax / qInn;
  const qUt = area(dUt / 1000) * vUt, tUt = Vmax / qUt;
  const V2 = Vmax * med.rho / rho2;
  const m1 = Vmax * med.rho, mAdd = vAdd * rhoAdd;
  const rhoMix = (rho2 * V2 + mAdd) / (V2 + vAdd);

  const intro = t`En sylinderformet tank skal lagre og varme opp **${med.navn}** (${med.egenskap}), $\rho = ${rhoTxt}$ ved 20 °C. Tanken har h = ${nt(H)} m og d = ${nt(d)} m. Den skal ikke fylles mer enn ${gapMm} mm fra toppen. ${forhold.tekst}

Innløp: d = ${dInn} mm, v = ${nt(vInn)} m/s. Utløp i bunnen: d = ${dUt} mm, v = ${nt(vUt)} m/s.`;

  const deler = [
    { id: "a", tekst: `Velg en hensiktsmessig metode for å måle nivået i tanken. Begrunn valget, og tegn og forklar metoden.`, maks: 10, tema: "niva", tegnOgForklar: true,
      fasit: `Godt valg: **${METODER[forhold.beste].navn}** – ${forhold.hvorfor}\n\n${METODER[forhold.beste].fasit}\n\nAndre metoder kan gi poeng hvis de begrunnes riktig for forholdene.`,
      hint: ["Les forholdene i oppgaveteksten nøye: åpen/lukket, damp, skum, slam, tetthet?", "Utelukk metodene som ikke tåler forholdene, og beskriv den beste med alle 6 punktene."] },
    { id: "b", tekst: "Hvor stort er det største volumet tanken kan fylles med?", maks: 6, tema: "tank",
      fasit: t`$h_{maks} = ${n(H)} - ${n(gapMm / 1000, 3)} = ${n(hMax, 3)}\ \text{m}$. $A = \frac{\pi \cdot ${n(d)}^2}{4} = ${n(A, 3)}\ \text{m}^2$. $V = A \cdot h_{maks} = ${n(Vmax, 2)}\ \text{m}^3$.`,
      hint: ["Fallgruve: tanken skal IKKE fylles helt. Hva er maks høyde?", t`$h_{maks} = $ tankhøyde − avstand fra toppen (mm → m). $V = \frac{\pi d^2}{4} \cdot h_{maks}$.`] },
    { id: "c", tekst: "Hvor lang tid tar det å fylle tanken til maks nivå?", maks: 7, tema: "stromning",
      fasit: t`$\dot{q}_{inn} = \frac{\pi \cdot ${n(dInn / 1000, 3)}^2}{4} \cdot ${n(vInn)} = ${sci(qInn)}\ \text{m}^3/\text{s}$. $t = \frac{${n(Vmax, 2)}}{${sci(qInn)}} = ${n(tInn, 0)}\ \text{s} = ${minsek(tInn)}$.`,
      hint: [t`Volumstrøm: $\dot{q} = A \cdot v$. Husk mm → m.`, t`$t = V/\dot{q}$ med volumet fra b).`] },
    { id: "d", tekst: "Velg målemetode for volumstrømmen i innløpet. Begrunn valget og forklar hvordan måleren virker.", maks: 7, tema: "stromning", tegnOgForklar: true,
      fasit: `Godt valg: **${METODER[med.maler].navn}** – ${med.hvorfor}\n\n${METODER[med.maler].fasit}`,
      hint: [`Hva betyr det at mediet er «${med.egenskap}»?`, "Er væsken ledende (magnetisk)? Seig (coriolis)? Turbulent og ren (vortex)?"] },
    { id: "e", tekst: t`Tanken fylles til maks med et ferdig produkt med $\rho = ${n(produktRho)}\ \text{kg/l}$. Hvor lang tid tar det å tømme tanken?`, maks: 6, tema: "tank",
      fasit: t`$\dot{q}_{ut} = \frac{\pi \cdot ${n(dUt / 1000, 3)}^2}{4} \cdot ${n(vUt)} = ${sci(qUt)}\ \text{m}^3/\text{s}$. $t = \frac{${n(Vmax, 2)}}{${sci(qUt)}} = ${n(tUt, 0)}\ \text{s} = ${minsek(tUt)}$. Tettheten påvirker ikke tiden (lurefelle).`,
      hint: ["Hvilke data trenger du egentlig? Er alle tallene i oppgaven nødvendige?", t`$\dot{q}_{ut} = A_{ut} \cdot v_{ut}$ og $t = V/\dot{q}$. Tettheten er en lurefelle.`] },
  ];
  // Velg enten oppvarming + blanding eller bare blanding
  deler.push(
    { id: "f", tekst: t`Tanken er fylt til maks med ${med.navn}. Væsken varmes opp, og tettheten synker til $${rho2}\ \text{kg/m}^3$. Hvor stort volum opptar væsken nå?`, maks: 7, tema: "tank",
      fasit: t`${kgL ? `$\\rho_1 = ${n(med.rho / 1000, 3)}\\ \\text{kg/l} = ${med.rho}\\ \\text{kg/m}^3$. ` : ""}Massen er den samme: $V_2 = V_1 \cdot \frac{\rho_1}{\rho_2} = ${n(Vmax, 2)} \cdot \frac{${med.rho}}{${rho2}} = ${n(V2, 2)}\ \text{m}^3$.`,
      hint: [kgL ? "Fallgruve: tettheten er oppgitt i kg/l. Gjør om til kg/m³ (× 1000)." : "Hva er det samme før og etter oppvarming?", t`$m = \rho_1 V_1 = \rho_2 V_2$ → $V_2 = V_1 \cdot \rho_1/\rho_2$.`] },
    { id: "g", tekst: t`Det blandes inn ${nt(vAdd)} m³ av et stoff med tetthet $${rhoAdd}\ \text{kg/m}^3$. Hva blir tettheten i blandingen?`, maks: 7, tema: "tank",
      fasit: t`$m_1 = ${n(V2, 2)} \cdot ${rho2} = ${n(rho2 * V2, 0)}\ \text{kg}$ (= massen fra start). $m_2 = ${n(vAdd)} \cdot ${rhoAdd} = ${n(mAdd, 0)}\ \text{kg}$. $\rho = \frac{${n(rho2 * V2, 0)} + ${n(mAdd, 0)}}{${n(V2, 2)} + ${n(vAdd)}} = ${n(rhoMix, 0)}\ \text{kg/m}^3$.`,
      hint: ["Regn ut massen av hver del.", t`$\rho_{bl} = \frac{m_1 + m_2}{V_1 + V_2}$ – bruk volumet etter oppvarming.`] },
  );
  return { id: `gen-tank-${seed}`, kilde: "Ny variant", type: "tank", tittel: `Tank-case – ${med.navn}`, tema: ["tank", "niva", "stromning"], intro, deler, seed, gen: "tank" };
}

// ---------- 2) Nivå/trykk i dybden ----------
export function genNiva(seed) {
  const r = rng(seed);
  const rho = range(r, 850, 1400, 5);
  const kgL = r() < 0.4;
  const rhoTxt = kgL ? `${n(rho / 1000, 3)}\\ \\text{kg/l}` : `${rho}\\ \\text{kg/m}^3`;
  const h = range(r, 2, 12, 0.5);
  const p = rho * G * h;
  const pBar = range(r, 0.3, 1.5, 0.01);
  const h2 = (pBar * 1e5) / (rho * G);
  const pl = range(r, 1, 4, 0.5);
  const hLukket = range(r, 1.5, 6, 0.1);
  const ph = pl + (rho * G * hLukket) / 1e5;
  const H = Math.ceil(hLukket + range(r, 1, 3, 1));
  const hMal = range(r, 0.5, H - 0.5, 0.5);
  const I = (16 / H) * hMal + 4;
  const h0 = range(r, 0.3, 1.5, 0.1);
  const dp0 = rho * G * h0, dpFull = rho * G * (h0 + H);
  const metode = pick(r, ["radar", "ultralyd", "kapasitiv", "boblerør", "veiing"]);
  const deler = [
    { id: "a", tekst: t`Regn ut trykket i bunnen av en åpen tank når væskehøyden er ${nt(h)} m og $\rho = ${rhoTxt}$.`, maks: 6, tema: "trykk",
      fasit: t`${kgL ? `$\\rho = ${rho}\\ \\text{kg/m}^3$. ` : ""}$p = \rho g h = ${rho} \cdot 9{,}81 \cdot ${n(h)} = ${n(p, 0)}\ \text{Pa} = ${n(p / 1e5, 3)}\ \text{bar}$.`,
      hint: [kgL ? "Fallgruve: kg/l → kg/m³ (× 1000)." : t`Bruk $p = \rho g h$.`, "Svaret blir i Pa. Del på 100 000 for bar."] },
    { id: "b", tekst: t`En trykktransmitter i bunnen av tanken viser ${nt(pBar)} bar. Hvor høyt står væsken?`, maks: 6, tema: "niva",
      fasit: t`$h = \frac{p}{\rho g} = \frac{${n(pBar * 1e5, 0)}}{${rho} \cdot 9{,}81} = ${n(h2, 2)}\ \text{m}$.`,
      hint: [t`Snu formelen: $h = p/(\rho g)$.`, "Bar → Pa først (× 100 000)."] },
    { id: "c", tekst: t`En lukket tank har gasstrykk over væsken. En d/p-celle viser $p_h = ${n(ph, 3)}$ bar på HP-siden og $p_l = ${n(pl)}$ bar på LP-siden. Hva er nivået?`, maks: 7, tema: "niva",
      fasit: t`$h = \frac{p_h - p_l}{\rho g} = \frac{(${n(ph, 3)} - ${n(pl)}) \cdot 10^5}{${rho} \cdot 9{,}81} = ${n(hLukket, 2)}\ \text{m}$.`,
      hint: ["LP-siden er koblet til gassrommet. Hva må trekkes fra?", t`$h = (p_h - p_l)/(\rho g)$ – husk bar → Pa.`] },
    { id: "d", tekst: t`Nivåtransmitteren er stilt inn med Zero = 0 m og Span = ${H} m (4–20 mA). Hva er utgangssignalet når nivået er ${nt(hMal)} m?`, maks: 6, tema: "kalibrering",
      fasit: t`$I = \frac{16}{${H} - 0} \cdot (${n(hMal)} - 0) + 4 = ${n(I, 2)}\ \text{mA}$.`,
      hint: ["Bruk formelen for utgangssignal.", t`Måleomfang = Span − Zero = ${H} m. Signalomfang = 16 mA.`] },
    { id: "e", tekst: t`d/p-cellen monteres ${nt(h0)} m **under** nullpunktet (0 %-nivå) i den åpne tanken. Hvilket differansetrykk skal gi 4 mA og hvilket skal gi 20 mA (fullt = ${H} m)? Forklar hvorfor.`, maks: 8, tema: "niva",
      fasit: t`Ved tom tank står det ${n(h0)} m væske over cellen: $\Delta p_{4\,mA} = \rho g h_0 = ${rho} \cdot 9{,}81 \cdot ${n(h0)} = ${n(dp0, 0)}\ \text{Pa}$. Fullt: $\Delta p_{20\,mA} = \rho g (h_0 + H) = ${n(dpFull, 0)}\ \text{Pa}$. Dette er **nullpunktforskyvning (zero-suppression)** – uten den viser målingen for mye.`,
      hint: ["Hva ser cellen når tanken er tom, hvis den står under nullpunktet?", t`4 mA: $\rho g h_0$. 20 mA: $\rho g (h_0 + H)$.`] },
    metodeDel("f", metode, 10),
  ];
  return { id: `gen-niva-${seed}`, kilde: "Ny variant", type: "dybde", tittel: "Nivå og trykk i dybden", tema: ["niva", "trykk"], deler, seed, gen: "niva" };
}

// ---------- 3) Temperatur i dybden ----------
const ALPHAS = [3.8e-3, 3.85e-3, 3.91e-3];
const BETA = -5.775e-7;
export function genTemp(seed, alpha = 3.91e-3) {
  const r = rng(seed);
  const tC = range(r, 20, 220, 5);
  const TK = tC + 273;
  const Rs = ALPHAS.map((a) => 100 * (1 + a * tC));
  const Rb = 100 * (1 + 3.91e-3 * tC + BETA * tC * tC);
  const Rgiven = range(r, 105, 180, 0.5);
  const tBack = (Rgiven / 100 - 1) / alpha;
  const zero = pick(r, [-50, -40, -30, -20, -10, 0]);
  const span = pick(r, [100, 150, 200, 250, 300]);
  const tSig = Math.min(span - 10, tC);
  const I = (16 / (span - zero)) * (tSig - zero) + 4;
  const len = range(r, 20, 120, 10), Aq = pick(r, [0.5, 0.75, 1, 1.5]);
  const RL = (0.0175 * len) / Aq;
  const feil = (2 * RL) / (alpha * 100);
  const metode = pick(r, ["pt100", "termoelement"]);
  const a = (alpha * 1000).toFixed(2).replace(/0$/, "").replace(".", "{,}");
  const deler = [
    { id: "a", tekst: t`Regn ut motstanden i et Pt100-element ved ${TK} K.`, maks: 7, tema: "temperatur",
      fasit: t`$t = ${TK} - 273 = ${tC}\ ^\circ\text{C}$. Med $\alpha = 3{,}8\cdot10^{-3}$: $${n(Rs[0], 2)}\ \Omega$. Med $\alpha = 3{,}85\cdot10^{-3}$: $${n(Rs[1], 2)}\ \Omega$. Med $\alpha = 3{,}91\cdot10^{-3}$: $${n(Rs[2], 2)}\ \Omega$ (med β-leddet: $${n(Rb, 2)}\ \Omega$). Studenten må skrive hvilken α som er brukt.`,
      hint: ["Fallgruve: temperaturen er i kelvin. Gjør om til °C først.", t`$R_t = R_0 (1 + \alpha t)$ med $R_0 = 100\ \Omega$. Skriv α.`] },
    { id: "b", tekst: t`En Pt100 måler ${nt(Rgiven, 1)} Ω. Hvilken temperatur er det? (Bruk $\alpha = ${a}\cdot10^{-3}$, uten β.)`, maks: 6, tema: "temperatur",
      fasit: t`$t \approx \frac{R/R_0 - 1}{\alpha} = \frac{${n(Rgiven / 100, 4)} - 1}{${n(alpha, 5)}} = ${n(tBack, 1)}\ ^\circ\text{C}$.`,
      hint: [t`Snu $R = R_0(1 + \alpha t)$.`, t`$t = (R/R_0 - 1)/\alpha$.`] },
    { id: "c", tekst: t`Temperaturtransmitteren har Zero = ${zero} °C og Span = ${span} °C (4–20 mA). Hva er utgangssignalet ved ${tSig} °C?`, maks: 7, tema: "kalibrering",
      fasit: t`Måleomfang $= ${span} - (${zero}) = ${span - zero}\ ^\circ\text{C}$. $I = \frac{16}{${span - zero}} \cdot (${tSig} - (${zero})) + 4 = ${n(I, 2)}\ \text{mA}$.`,
      hint: [zero < 0 ? "Fallgruve: negativ zero. Måleomfang = Span − (−Zero)." : "Måleomfang = Span − Zero.", t`$I = \frac{16}{\text{måleomfang}}(t - \text{Zero}) + 4$.`] },
    { id: "d", tekst: t`En Pt100 kobles med **2-lederkobling** og ${len} m kobberkabel med tverrsnitt ${nt(Aq)} mm² ($\rho_{Cu} = 0{,}0175\ \Omega\cdot\text{mm}^2/\text{m}$). Hvor stor blir temperaturfeilen omtrent? Hva kan du gjøre med det?`, maks: 7, tema: "temperatur",
      fasit: t`Én leder: $R = \rho l / A = 0{,}0175 \cdot ${len} / ${n(Aq)} = ${n(RL, 3)}\ \Omega$. To ledere: $${n(2 * RL, 3)}\ \Omega$. Pt100 endres ca. $100\alpha = ${n(alpha * 100, 3)}\ \Omega/^\circ\text{C}$ → feil ≈ ${nt(feil, 1)} °C for høyt. Løsning: 3- eller 4-lederkobling.`,
      hint: [t`Bruk $R = \rho l/A$ for én leder – og husk at strømmen går i to ledere.`, t`Del ledningsmotstanden på hvor mange ohm Pt100 endrer seg per grad ($\approx 100 \cdot \alpha$).`] },
    metodeDel("e", metode, 10),
  ];
  return { id: `gen-temp-${seed}`, kilde: "Ny variant", type: "dybde", tittel: "Temperatur i dybden", tema: ["temperatur", "kalibrering"], deler, seed, gen: "temp" };
}

// ---------- 4) Strømning i dybden ----------
export function genStrom(seed) {
  const r = rng(seed);
  const dmm = pick(r, [50, 65, 80, 100, 125, 150]);
  const v = range(r, 0.5, 3.5, 0.1);
  const rho = pick(r, [1000, 850, 1025, 1100]);
  const mu = pick(r, [0.001, 0.001, 0.05, 0.3]);
  const q = area(dmm / 1000) * v;
  const mdot = q * rho;
  const Re = (rho * v * (dmm / 1000)) / mu;
  const d2 = pick(r, [0.5, 0.6, 0.7].map((f) => Math.round(dmm * f)));
  const v2 = v * (dmm / d2) ** 2;
  const dp = 0.5 * rho * (v2 * v2 - v * v);
  const metode = pick(r, ["maleskive", "magnetisk", "vortex", "coriolis", "ultralydstrom"]);
  const regime = Re < 2000 ? "laminær" : Re > 4000 ? "turbulent" : "i overgangsområdet";
  const deler = [
    { id: "a", tekst: t`Et rør med d = ${dmm} mm har middelhastighet ${nt(v)} m/s. Finn volumstrømmen i m³/s og m³/h.`, maks: 6, tema: "stromning",
      fasit: t`$\dot{q} = \frac{\pi \cdot ${n(dmm / 1000, 3)}^2}{4} \cdot ${n(v)} = ${sci(q)}\ \text{m}^3/\text{s} = ${n(q * 3600, 1)}\ \text{m}^3/\text{h}$.`,
      hint: [t`$\dot{q} = A \cdot v$, $A = \pi d^2/4$ (mm → m).`, "1 m³/s = 3600 m³/h."] },
    { id: "b", tekst: t`Væsken har $\rho = ${rho}\ \text{kg/m}^3$. Hva er massestrømmen?`, maks: 5, tema: "stromning",
      fasit: t`$\dot{m} = \dot{q} \cdot \rho = ${sci(q)} \cdot ${rho} = ${n(mdot, 2)}\ \text{kg/s}$.`,
      hint: [t`$\dot{m} = \dot{q} \cdot \rho$.`, "Bruk volumstrømmen i m³/s."] },
    { id: "c", tekst: t`Viskositeten er $\mu = ${n(mu, 3)}\ \text{Pa·s}$. Regn ut Reynolds tall. Er strømningen laminær eller turbulent, og kan en vortexmåler brukes?`, maks: 7, tema: "stromning",
      fasit: t`$Re = \frac{\rho v D}{\mu} = \frac{${rho} \cdot ${n(v)} \cdot ${n(dmm / 1000, 3)}}{${n(mu, 3)}} = ${n(Re, 0)}$ → ${regime}. ${Re > 4000 ? "Vortex kan brukes (krever turbulent strømning)." : "Vortex fungerer dårlig – krever turbulent strømning (Re > 4000). Coriolis passer bedre."}`,
      hint: [t`$Re = \rho v D / \mu$ med D i meter.`, "Re < 2000 laminær, > 4000 turbulent. Vortex og måleskive krever turbulent."] },
    { id: "d", tekst: t`Røret snevres inn fra ${dmm} mm til ${d2} mm. Hva blir hastigheten i innsnevringen, og hvor stort blir trykkfallet (Bernoulli, uten tap)?`, maks: 8, tema: "stromning",
      fasit: t`Kontinuitet: $v_2 = v_1 (d_1/d_2)^2 = ${n(v)} \cdot (${dmm}/${d2})^2 = ${n(v2, 2)}\ \text{m/s}$. Bernoulli: $\Delta p = \tfrac12 \rho (v_2^2 - v_1^2) = 0{,}5 \cdot ${rho} \cdot (${n(v2, 2)}^2 - ${n(v)}^2) = ${n(dp, 0)}\ \text{Pa} = ${n(dp / 1e5, 3)}\ \text{bar}$.`,
      hint: [t`Kontinuitetslikningen: $d_1^2 v_1 = d_2^2 v_2$.`, t`Bernoulli: $\Delta p = \tfrac12 \rho (v_2^2 - v_1^2)$.`] },
    metodeDel("e", metode, 9),
  ];
  return { id: `gen-strom-${seed}`, kilde: "Ny variant", type: "dybde", tittel: "Gjennomstrømning i dybden", tema: ["stromning"], deler, seed, gen: "strom" };
}

// ---------- 5) Kalibrering / 4–20 mA i dybden ----------
export function genKalib(seed) {
  const r = rng(seed);
  const kind = pick(r, [
    { enhet: "bar", range: [0, 60], zero: [5, 10, 15, 20], span: [30, 35, 40, 50] },
    { enhet: "°C", range: [-50, 400], zero: [-40, -20, -10, 0], span: [100, 150, 200, 250] },
    { enhet: "m", range: [0, 20], zero: [0, 0.5, 1], span: [5, 6, 8, 10] },
  ]);
  const Z = pick(r, kind.zero), S = pick(r, kind.span), M = S - Z;
  const x = Math.round((Z + M * range(r, 0.15, 0.9, 0.05)) * 10) / 10;
  const I = (16 / M) * (x - Z) + 4;
  const Ig = range(r, 5, 19, 0.5);
  const xg = ((Ig - 4) * M) / 16 + Z;
  const avvikmA = range(r, -0.08, 0.08, 0.01) || 0.03;
  const pct = (avvikmA / 16) * 100;
  const e = [range(r, 0.05, 0.3, 0.05), range(r, 0.05, 0.3, 0.05), range(r, 0.02, 0.2, 0.01)];
  const rss = Math.sqrt(e.reduce((s, v) => s + v * v, 0));
  const u = kind.enhet === "°C" ? "^\\circ\\text{C}" : `\\text{${kind.enhet}}`;
  const deler = [
    { id: "a", tekst: `Et instrument har Range ${kind.range[0]} til ${kind.range[1]} ${kind.enhet} og er stilt inn fra ${nt(Z)} til ${nt(S)} ${kind.enhet} (4–20 mA). Hva er måleområde, måleomfang, Span og Zero?`, maks: 6, tema: "kalibrering",
      fasit: t`Måleområde: ${n(Z)} → ${n(S)} $${u}$. Måleomfang: $${n(S)} - (${n(Z)}) = ${n(M)}\ ${u}$. Span = ${n(S)} $${u}$ (øvre målegrense, 20 mA). Zero = ${n(Z)} $${u}$ (nedre målegrense, 4 mA).`,
      hint: ["Lærerens definisjon: Span = øvre målegrense.", "Måleomfang = Span − Zero."] },
    { id: "b", tekst: `Hva er utgangssignalet når målt verdi er ${nt(x)} ${kind.enhet}?`, maks: 6, tema: "kalibrering",
      fasit: t`$I = \frac{16}{${n(M)}}(${n(x)} - (${n(Z)})) + 4 = ${n(I, 2)}\ \text{mA}$.`,
      hint: ["Formelen for utgangssignal.", Z < 0 ? "Negativ zero: minus minus blir pluss." : t`Signalomfang/måleomfang = 16/${nt(M)}.`] },
    { id: "c", tekst: `Instrumentet viser ${nt(Ig)} mA. Hva er målt verdi?`, maks: 6, tema: "kalibrering",
      fasit: t`$\text{Målt} = \frac{(I - 4) \cdot \text{måleomfang}}{16} + \text{Zero} = \frac{(${n(Ig)} - 4) \cdot ${n(M)}}{16} + (${n(Z)}) = ${n(xg, 2)}\ ${u}$.`,
      hint: ["Snu formelen.", t`Målt = (I − 4) · måleomfang / 16 + Zero.`] },
    { id: "d", tekst: `Ved kalibrering på 0 % skal instrumentet gi 4,000 mA, men det gir ${nt(4 + avvikmA, 3)} mA. Hvor stort er avviket i % av måleomfanget? Må det justeres hvis toleransen er ±0,25 %?`, maks: 6, tema: "kalibrering",
      fasit: t`$\frac{${n(4 + avvikmA, 3)} - 4{,}000}{16} \cdot 100 = ${n(pct, 2)}\ \%$. ${Math.abs(pct) > 0.25 ? "Utenfor toleransen → må justeres (zero), og så kalibreres på nytt." : "Innenfor toleransen → ingen justering, bare dokumenter i kalibreringsbeviset."}`,
      hint: ["Regn i mA: signalomfanget er 16 mA.", t`Nøyaktighet = avvik/måleomfang · 100 %.`] },
    { id: "e", tekst: `Et målesystem har tre feilkilder: ±${nt(e[0])} %, ±${nt(e[1])} % og ±${nt(e[2])} %. Hva er total målefeil (RSS)?`, maks: 5, tema: "kalibrering",
      fasit: t`$e_{tot} = \sqrt{${n(e[0])}^2 + ${n(e[1])}^2 + ${n(e[2])}^2} = \pm ${n(rss, 2)}\ \%$.`,
      hint: ["Feilene legges ikke rett sammen.", t`$e_{tot} = \sqrt{e_1^2 + e_2^2 + e_3^2}$.`] },
    { id: "f", tekst: "Hva er forskjellen mellom kalibrering og justering?", maks: 6, tema: "kalibrering", fasit: BEGREP_FASIT.kalibrering,
      hint: ["Kontrollere vs. korrigere.", "Referanse, 5 punkter opp og ned, kalibreringsbevis."] },
  ];
  return { id: `gen-kalib-${seed}`, kilde: "Ny variant", type: "dybde", tittel: "Kalibrering og 4–20 mA i dybden", tema: ["kalibrering"], deler, seed, gen: "kalib" };
}

// ---------- 6) Begreper ----------
const BEGREPER = [
  ["HART-protokoll", "hart", "kommunikasjon"], ["Dødtid", "dodtid", "temperatur"], ["Overtrykk", "overtrykk", "trykk"],
  ["Absolutttrykk", "absolutt", "trykk"], ["Undertrykk", "undertrykk", "trykk"], ["Differansetrykk", "differansetrykk", "trykk"],
  ["Hysterese", "hysterese", "kalibrering"], ["Sporbarhet", "sporbarhet", "kalibrering"], ["Kalibrering og justering", "kalibrering", "kalibrering"],
  ["Målenøyaktighet", "noyaktighet", "kalibrering"], ["Reynolds tall", "reynolds", "stromning"], ["Oppløsning", "opplosning", "kalibrering"],
  ["Range, Span og Zero", null, "kalibrering"],
];
export function genBegreper(seed) {
  const r = rng(seed);
  const valgt = shuffle(r, BEGREPER).slice(0, 5);
  const deler = valgt.map(([navn, key, tema], i) => ({
    id: "abcde"[i], tekst: `Tegn og forklar: **${navn}**`, maks: 5, tema,
    fasit: key ? BEGREP_FASIT[key] : `${BEGREP_FASIT.range} ${BEGREP_FASIT.span} ${BEGREP_FASIT.zero} Måleomfang = Span − Zero.`,
    hint: ["Start med en presis definisjon.", "Ta med årsak/bruk, et eksempel og en liten skisse."],
  }));
  return { id: `gen-begrep-${seed}`, kilde: "Ny variant", type: "begreper", tittel: "Oppgave 1 – begreper", tema: [...new Set(deler.map((d) => d.tema))], intro: "Teorioppgaver skal besvares utfyllende.", deler, seed, gen: "begrep" };
}

export const GENERATORS = { tank: genTank, niva: genNiva, temp: genTemp, strom: genStrom, kalib: genKalib, begrep: genBegreper };

export function generate(kind, seed, opts = {}) {
  const fn = GENERATORS[kind];
  if (!fn) throw new Error("Ukjent oppgavetype: " + kind);
  const s = seed ?? Math.floor(Math.random() * 1e9);
  return kind === "temp" ? fn(s, opts.alpha) : fn(s);
}

// En hel prøve: begreper + én måletype i dybden + tank-case.
export function generateExam(seed) {
  const r = rng(seed);
  const dybde = pick(r, ["niva", "temp", "strom", "kalib"]);
  return [genBegreper(seed + 1), generate(dybde, seed + 2), genTank(seed + 3)];
}
