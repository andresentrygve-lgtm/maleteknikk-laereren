// Formelsiden: alle formlene fra lærerens ark, snudd, med små kalkulatorer.
import { getStatus } from "../api.js";
import { md } from "../render.js";
import { figById, figHtml } from "../figures.js";

// Skisser fra arkene som hører til hver formelgruppe
const SEC_FIGS = [["form-2", "beg-1", "temp-9"], ["form-3", "form-4", "form-1", "beg-3"], ["form-5", "temp-3", "temp-4", "temp-1"], ["form-6", "flow-1", "flow-2", "beg-4"], ["form-7", "slutt-1"]];

const t = String.raw;
const SECTIONS = [
  ["Grunnleggende (alle temaer)", [
    [t`$$I = \frac{\text{Signalomfang}}{\text{Måleomfang}}\,(\text{Målt} - \text{Zero}) + \text{Signalnullpunkt}$$`, t`Snudd: $\text{Målt} = \dfrac{(I - 4)\cdot \text{måleomfang}}{16} + \text{Zero}$ · $\% = \dfrac{I-4}{16}\cdot 100$ · Måleomfang $= \text{Span} - \text{Zero}$`],
    [t`$$\text{Forsterkning} = \frac{\text{Signalomfang}}{\text{Måleomfang}}$$`, t`Endring ut = forsterkning · endring inn. 15–35 bar → 0,8 mA/bar.`],
    [t`$$\text{Nøyaktighet} = \frac{\text{avvik}}{\text{måleomfang}}\cdot 100\,\%$$`, t`Snudd: avvik $= \dfrac{\text{nøyaktighet}\cdot\text{måleomfang}}{100}$ · RSS: $e_{tot} = \sqrt{e_1^2 + e_2^2 + e_3^2}$`],
  ]],
  ["Trykk og nivå", [
    [t`$$p = \frac{F}{A} \qquad p = \rho g h$$`, t`Snudd: $F = pA$ · $h = \dfrac{p}{\rho g}$ · $\rho = \dfrac{p}{gh}$ · 1 bar = 100 000 Pa · 10 m vann ≈ 1 bar`],
    [t`$$h = \frac{p_h - p_l}{\rho g}$$`, t`Lukket tank: LP til gassrommet. Under zero: $\Delta p_{4\,mA} = \rho g h_0$ (nullpunktforskyvning).`],
    [t`$$C = \varepsilon\frac{A}{l}$$`, t`Kapasitiv: høyere nivå → større ε mellom stav og vegg → større C.`],
    [t`$$a = \frac{c\cdot t}{2} \qquad h = H - a$$`, t`Radar $c = 3\cdot10^8$ m/s · ultralyd $v \approx 343$ m/s.`],
  ]],
  ["Temperatur", [
    [t`$$R_t = R_0\,(1 + \alpha t + \beta t^2)$$`, t`$R_0 = 100\ \Omega$ · α = 3,8 / 3,85 / 3,91·10⁻³ (bruk arket) · $\beta = -5{,}775\cdot10^{-7}$ · snudd: $t \approx \dfrac{R/R_0 - 1}{\alpha}$ · $t = T - 273$`],
    [t`$$R = \frac{\rho\, l}{A}$$`, t`Kobber $\rho = 0{,}0175\ \Omega\,\text{mm}^2/\text{m}$. 2-leder: feil = $2R_L / (100\alpha)$ °C.`],
  ]],
  ["Strømning", [
    [t`$$\dot q = A\cdot v \qquad \dot m = \dot q\cdot\rho \qquad t = \frac{V}{\dot q}$$`, t`Snudd: $v = \dot q/A$ · $d = \sqrt{4\dot q/(\pi v)}$ · 1 m³/s = 3600 m³/h`],
    [t`$$d_1^2 v_1 = d_2^2 v_2$$`, t`$v_2 = v_1 (d_1/d_2)^2$ – halv diameter = 4× fart.`],
    [t`$$p_1 + \tfrac12\rho v_1^2 = p_2 + \tfrac12\rho v_2^2$$`, t`$v_2 = \sqrt{\dfrac{(p_1 + \frac{\rho}{2}v_1^2 - p_2)\cdot 2}{\rho}}$ · $\Delta p = \tfrac12\rho(v_2^2 - v_1^2)$`],
    [t`$$Re = \frac{\rho v D}{\mu}$$`, t`< 2000 laminær · 2000–4000 overgang · > 4000 turbulent.`],
    [t`$$\dot q = k\sqrt{\frac{\Delta p}{\rho}} \qquad v = \sqrt{\frac{2}{\rho}(p_t - p_s)}$$`, t`Kvadratisk måling (måleskive) · gasshastighet (pitot). Stod på arket 27.11.25.`],
  ]],
  ["Geometri, tetthet og blanding", [
    [t`$$A = \pi r^2 = \frac{\pi d^2}{4} \qquad V = A\cdot h \qquad O = \pi d$$`, t`Maks fyllnivå: $h_{maks} = H - \text{avstand fra topp}$. mm → m!`],
    [t`$$\rho = \frac{m}{V} \qquad V_2 = V_1\frac{\rho_1}{\rho_2} \qquad \rho_{bl} = \frac{m_1 + m_2}{V_1 + V_2}$$`, t`Volumandel: $\rho = a_1\rho_1 + a_2\rho_2$ · kg/l × 1000 = kg/m³`],
  ]],
];

const num = (s) => { const v = parseFloat(String(s).replace(/\s/g, "").replace(",", ".")); return isFinite(v) ? v : NaN; };
const f = (x, d = 3) => (isFinite(x) ? Number(x.toPrecision(6)).toLocaleString("nb-NO", { maximumFractionDigits: d }) : "–");
const ms = (s) => (isFinite(s) ? `${Math.floor(s / 60)} min ${Math.round(s % 60)} s` : "–");

const CALCS = [
  { t: "4–20 mA ⇄ målt verdi", i: [["z", "Zero", "15"], ["s", "Span", "35"], ["x", "Målt verdi", "28"], ["ma", "Signal (mA)", "12"]],
    c: (v) => { const M = v.s - v.z; return `I = ${f((16 / M) * (v.x - v.z) + 4)} mA · ${f(((v.x - v.z) / M) * 100, 1)} %<br>${f(v.ma)} mA → målt = ${f(((v.ma - 4) * M) / 16 + v.z)} · måleomfang ${f(M)}`; } },
  { t: "Hydrostatisk trykk ⇄ nivå", i: [["rho", "ρ (kg/m³)", "1063"], ["h", "h (m)", "10"], ["p", "p (bar)", "1,04"], ["pl", "p_l (bar, lukket)", "0"]],
    c: (v) => `p = ${f(v.rho * 9.81 * v.h, 0)} Pa = ${f((v.rho * 9.81 * v.h) / 1e5, 4)} bar<br>h = ${f(((v.p - v.pl) * 1e5) / (v.rho * 9.81))} m` },
  { t: "Pt100", i: [["tc", "t (°C)", "50"], ["tk", "eller T (K)", ""], ["a", "α (·10⁻³)", "3,91"], ["r", "R (Ω) → t", "119,4"]],
    c: (v) => { const tc = isFinite(v.tk) ? v.tk - 273 : v.tc; const a = v.a / 1000, B = -5.775e-7; return `t = ${f(tc)} °C → R = ${f(100 * (1 + a * tc), 3)} Ω (med β: ${f(100 * (1 + a * tc + B * tc * tc), 3)} Ω)<br>R = ${f(v.r)} Ω → t ≈ ${f((v.r / 100 - 1) / a, 2)} °C (uten β)`; } },
  { t: "Rør: volumstrøm og tid", i: [["d", "d (mm)", "75"], ["v", "v (m/s)", "2,6"], ["V", "Volum (m³)", "12,57"], ["rho", "ρ (kg/m³)", "1125"]],
    c: (v) => { const q = (Math.PI * (v.d / 1000) ** 2) / 4 * v.v; return `q̇ = ${f(q, 6)} m³/s = ${f(q * 3600, 2)} m³/h<br>t = ${f(v.V / q, 0)} s = ${ms(v.V / q)} · ṁ = ${f(q * v.rho, 3)} kg/s`; } },
  { t: "Tank: volum og maks nivå", i: [["d", "d (m)", "2"], ["H", "h (m)", "6"], ["gap", "Avstand fra topp (mm)", "500"]],
    c: (v) => { const A = (Math.PI * v.d ** 2) / 4; const hm = v.H - (isFinite(v.gap) ? v.gap : 0) / 1000; return `A = ${f(A, 4)} m² · V hele = ${f(A * v.H)} m³<br>h maks = ${f(hm)} m → V maks = ${f(A * hm)} m³`; } },
  { t: "Kontinuitet og Bernoulli", i: [["d1", "d₁ (mm)", "100"], ["d2", "d₂ (mm)", "50"], ["v1", "v₁ (m/s)", "2"], ["rho", "ρ (kg/m³)", "1000"]],
    c: (v) => { const v2 = v.v1 * (v.d1 / v.d2) ** 2; const dp = 0.5 * v.rho * (v2 * v2 - v.v1 * v.v1); return `v₂ = ${f(v2)} m/s<br>Δp = ${f(dp, 0)} Pa = ${f(dp / 1e5, 4)} bar`; } },
  { t: "Reynolds tall", i: [["rho", "ρ (kg/m³)", "1000"], ["v", "v (m/s)", "2"], ["D", "D (mm)", "100"], ["mu", "μ (Pa·s)", "0,001"]],
    c: (v) => { const re = (v.rho * v.v * v.D / 1000) / v.mu; return `Re = ${f(re, 0)} → ${re < 2000 ? "laminær" : re > 4000 ? "turbulent" : "overgang"}`; } },
  { t: "Tetthet og blanding", i: [["V1", "V₁ (m³)", "10"], ["r1", "ρ₁ (kg/m³)", "1125"], ["r2", "ρ₂ etter oppvarming", "1090"], ["Va", "Tilsatt V (m³)", "1,5"], ["ra", "Tilsatt ρ", "2500"]],
    c: (v) => { const V2 = (v.V1 * v.r1) / v.r2; const m = v.V1 * v.r1 + v.Va * v.ra; return `V₂ = ${f(V2)} m³ (massen ${f(v.V1 * v.r1, 0)} kg er lik)<br>ρ blanding = ${f(m / (V2 + v.Va), 1)} kg/m³`; } },
  { t: "Nøyaktighet og RSS", i: [["av", "Avvik", "0,05"], ["mo", "Måleomfang", "20"], ["e1", "e₁ (%)", "0,1"], ["e2", "e₂ (%)", "0,2"], ["e3", "e₃ (%)", "0,05"]],
    c: (v) => `Nøyaktighet = ${f((v.av / v.mo) * 100, 3)} %<br>e tot = ±${f(Math.sqrt(v.e1 ** 2 + v.e2 ** 2 + (v.e3 || 0) ** 2), 3)} %` },
  { t: "Enheter", i: [["bar", "bar", "1"], ["k", "K", "323"]],
    c: (v) => `${f(v.bar)} bar = ${f(v.bar * 1e5, 0)} Pa = ${f(v.bar * 14.5038, 2)} psi = ${f(v.bar * 750.06, 1)} mmHg<br>${f(v.k)} K = ${f(v.k - 273)} °C (eksakt ${f(v.k - 273.15, 2)})` },
];

export default async function formulas(view) {
  const st = await getStatus();
  view.innerHTML = `
    <div class="eyebrow">Formelark ${st.settings.alpha ? `· α = ${st.settings.alpha.replace(".", ",")}·10⁻³` : ""}</div>
    <h1 class="title">Formler</h1>
    <p class="lead">Alle formlene fra lærerens ark – med snudde versjoner. Bruk kalkulatorene til å sjekke svarene dine.</p>
    ${SECTIONS.map(([h, list], si) => `<section><div class="eyebrow" style="margin-bottom:10px">${h}</div>${(() => { const fs = (SEC_FIGS[si] || []).map(figById).filter(Boolean); return fs.length ? `<div class="fig-strip" style="margin-bottom:12px">${fs.map((f) => figHtml(f, { size: "mini" })).join("")}</div>` : ""; })()}<div class="grid c2 fgrid">${list.map(([fm, ex]) => `<div class="card formula"><div class="md">${md(fm)}</div><div class="md small muted">${md(ex)}</div></div>`).join("")}</div></section>`).join("")}
    <section><div class="eyebrow" style="margin-bottom:10px">Kalkulatorer</div>
      <div class="grid c2">${CALCS.map((c, ci) => `<div class="card" data-calc="${ci}"><div style="margin-bottom:12px">${c.t}</div>
        <div class="calc">${c.i.map(([id, label, val]) => `<label class="field"><span>${label}</span><input type="text" inputmode="decimal" data-id="${id}" value="${val}"></label>`).join("")}
        <div class="out"></div></div></div>`).join("")}</div>
    </section>`;
  const update = (card) => {
    const c = CALCS[Number(card.dataset.calc)];
    const v = {};
    card.querySelectorAll("input").forEach((i) => (v[i.dataset.id] = num(i.value)));
    try { card.querySelector(".out").innerHTML = c.c(v); } catch { card.querySelector(".out").textContent = "–"; }
  };
  view.querySelectorAll("[data-calc]").forEach((card) => { update(card); card.addEventListener("input", () => update(card)); });
}
