// Henter skissene (SVG) fra dine egne A4-ark i kilde-html/ slik at appen kan vise dem
// ved siden av teksten. Ingen nye skisser blir funnet på – alt kommer fra arkene.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./knowledge.js";

const DIR = process.env.KILDE_HTML_DIR || path.join(ROOT, "kilde-html");

// fil → [prefiks, standard-tema]
const FILER = {
  "niva.html": ["niva", "niva"],
  "temp.html": ["temp", "temperatur"],
  "flow.html": ["flow", "stromning"],
  "begreper.html": ["beg", "kalibrering"],
  "formler_liggende.html": ["form", null],
  "signaler.html": ["sig", "kommunikasjon"],
  "slutt.html": ["slutt", "tank"],
  "studiehefte_index.html": ["hefte", null],
};

// Tema og ekstra søkeord per tittel (små bokstaver, delstrenger)
const REGLER = [
  [/osi/, "kommunikasjon", ["osi", "osi-modellen", "7 lag", "datakommunikasjon", "applikasjon", "fysisk lag"]],
  [/signalmodulering/, "kommunikasjon", ["signalmodulering", "modulering", "fsk", "1200 hz", "2200 hz", "overlagret"]],
  [/lokal avlesning|historikk/, "kommunikasjon", ["historikk", "modicon", "automasjon", "releestyring", "lokal avlesning", "dick morley"]],
  [/standardsignal/, "kommunikasjon", ["standardsignaler", "standardsignal", "0,2–1 bar", "pneumatisk", "1–5 v"]],
  [/levende null/, "kommunikasjon", ["levende null", "kabelbrudd", "starter på 4", "4 ma"]],
  [/last i 4–20|sløyfen/, "kommunikasjon", ["last i 4–20", "4–20 ma-sløyfen", "r maks", "forsyningsspenning", "675"]],
  [/2 av 3|2oo3|pressostat/, "trykk", ["2 av 3", "2oo3", "pressostat", "pressostater"]],
  [/bobler/, "niva", ["boblerør", "bobler"]],
  [/kvadratisk|differansetrykk-måler/, "stromning", ["måleskive", "kvadratisk", "differansetrykkmåler"]],
  [/nivå fra differansetrykk/, "niva", ["d/p-celle", "differansetrykk", "nivå"]],
  [/kapasitans/, "niva", ["kapasitiv", "kapasitans"]],
  [/geometri/, "tank", ["volum", "areal", "sylinder"]],
  [/begreper for nøyaktighet/, "kalibrering", ["nøyaktighet", "presisjon", "riktighet"]],
  [/hydrostat|d\/p|differansetrykkcelle/, "niva", ["hydrostatisk", "d/p-celle", "dp-celle", "differansetrykk", "ρgh", "transmitter"]],
  [/ultralyd \(gangtid|ultralyd.*doppler/, "stromning", ["ultralyd strømning", "gangtid", "doppler"]],
  [/ultralyd og radar/, "niva", ["ultralyd", "radar", "ekko"]],
  [/^3\. ultralyd|^ultralyd$/, "niva", ["ultralyd", "ekko", "lydpuls"]],
  [/radar/, "niva", ["radar", "mikrobølger", "guided"]],
  [/kapasitiv/, "niva", ["kapasitiv", "kondensator", "ε"]],
  [/veiing/, "niva", ["veiing", "lastcelle", "veieceller"]],
  [/flottør/, "niva", ["flottør", "grenseverdi"]],
  [/vibrasjon|stemmegaffel/, "niva", ["vibrasjon", "stemmegaffel", "grensebryter"]],
  [/radioaktiv/, "niva", ["radioaktiv", "gamma"]],
  [/temperaturskala/, "temperatur", ["kelvin", "celsius", "temperaturskala", "°c"]],
  [/termoelement/, "temperatur", ["termoelement", "seebeck", "kaldt lodd", "kompensasjonskabel"]],
  [/pt100/, "temperatur", ["pt100", "resistanstermometer", "rtd"]],
  [/lederkobling|ledere/, "temperatur", ["2-leder", "3-leder", "4-leder", "toleder", "ledningsmotstand"]],
  [/beskyttelsesrør|treghet/, "temperatur", ["beskyttelsesrør", "lomme", "treghet", "tidskonstant"]],
  [/bimetall|væsketermometer|termostat/, "temperatur", ["bimetall", "termostat", "væsketermometer"]],
  [/infrarød|^7\. ir/, "temperatur", ["ir", "infrarød", "pyrometer", "emissivitet"]],
  [/kalibrering og justering/, "kalibrering", ["kalibrering", "justering", "kalibrator"]],
  [/målenøyaktighet|total feil/, "kalibrering", ["nøyaktighet", "rss", "total feil", "kvadratrot"]],
  [/måleskive/, "stromning", ["måleskive", "blende", "kvadratisk", "orifice"]],
  [/venturi|pitot|annubar/, "stromning", ["venturi", "pitot", "annubar", "bernoulli"]],
  [/magnetisk|induktiv/, "stromning", ["magnetisk", "induktiv", "faraday", "magmeter"]],
  [/vortex|virvel/, "stromning", ["vortex", "virvel", "kármán"]],
  [/coriolis/, "stromning", ["coriolis", "massestrøm"]],
  [/turbin|rotameter|strømningsvakt/, "stromning", ["turbin", "rotameter", "strømningsvakt"]],
  [/trykkmålere/, "trykk", ["bourdon", "trykkmåler", "manometer", "membran"]],
  [/trykkenheter|referanser|trykkreferanser/, "trykk", ["trykkenheter", "bar", "pascal", "absolutt", "overtrykk"]],
  [/range|span|zero/, "kalibrering", ["range", "span", "zero", "måleomfang"]],
  [/oppløsning/, "kalibrering", ["oppløsning"]],
  [/absolutt-|over-|differansetrykk$/, "trykk", ["absolutt", "overtrykk", "undertrykk", "differansetrykk", "vakuum"]],
  [/reynolds/, "stromning", ["reynolds", "laminær", "turbulent"]],
  [/hart/, "kommunikasjon", ["hart", "fsk", "digital"]],
  [/dødtid/, "temperatur", ["dødtid"]],
  [/hysterese/, "kalibrering", ["hysterese"]],
  [/sporbarhet/, "kalibrering", ["sporbarhet", "referanse", "sertifikat"]],
  [/forrigling/, "niva", ["forrigling"]],
  [/kraft per areal/, "trykk", ["p = f/a", "kraft", "areal"]],
  [/resistans og temperatur/, "temperatur", ["pt100", "r = r0"]],
  [/kontinuitet|fire ganger/, "stromning", ["kontinuitet", "diameter", "hastighet"]],
  [/areal, volum|omkrets/, "tank", ["volum", "areal", "sylinder"]],
  [/volumstrøm|massestrøm/, "stromning", ["volumstrøm", "massestrøm", "q = a·v"]],
  [/nytt – må inn/, "tank", ["tank"]],
];

const stopp = new Set(["og", "i", "på", "for", "med", "til", "av", "en", "et", "the", "måling", "eksempel"]);
const strip = (h) => h.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

// Arkene styler skissene med CSS (klasser og variabler). Den CSS-en må bli med inn i skissen,
// ellers blir flatene svarte når skissen vises alene.
function svgCss(html) {
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const vars = Object.fromEntries([...css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)].map((m) => [m[1], m[2].trim()]));
  const rules = [...css.matchAll(/(?<=^|[}\s])(svg\b[^{}]*)\{([^}]*)\}/gm)]
    .map((m) => `${m[1].replace(/\bsvg\s+/g, "").trim() || "svg"}{${m[2]}}`)
    .filter((r) => !/^svg\{/.test(r) && !/\{\s*\}$/.test(r)) // størrelsesregler for selve svg-elementet gjelder ikke her
    .map((r) => r.replace(/var\((--[\w-]+)\)/g, (_, v) => vars[v] || "#333").replace(/font-family:[^;}]+;?/g, ""));
  return { css: rules.join(""), vars };
}

function rens(svg, css = "") {
  // Egen fil, men vi fjerner likevel alt som kan kjøre kode.
  return svg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/<svg\b(?![^>]*xmlns=)/, '<svg xmlns="http://www.w3.org/2000/svg"')
    .replace(/font-family="[^"]*"/g, "")
    .replace(/<svg\b/, '<svg font-family="DejaVu Sans Condensed, Arial Narrow, Helvetica, Arial, sans-serif"')
    .replace(/(<svg\b[^>]*>)/, css ? `$1<style>${css}</style>` : "$1");
}

let cache = null;
export function loadFigures() {
  if (cache) return cache;
  const out = [];
  for (const [fil, [pre, stdTema]] of Object.entries(FILER)) {
    const p = path.join(DIR, fil);
    if (!fs.existsSync(p)) continue;
    const html = fs.readFileSync(p, "utf8");
    const { css, vars } = svgCss(html);
    let n = 0;
    const re = /<svg[\s\S]*?<\/svg>/g;
    let m;
    while ((m = re.exec(html))) {
      n++;
      const before = html.slice(Math.max(0, m.index - 1500), m.index);
      // nærmeste overskrift før skissen
      const hs = [...before.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/g)];
      let tittel = hs.length ? strip(hs.at(-1)[1]) : "";
      // teksten etter skissen i samme kort (til neste kort)
      const after = html.slice(m.index + m[0].length, m.index + m[0].length + 2500);
      const slutt = after.search(/<div class="(c|card)[" ]|<h2/);
      const tekstHtml = after.slice(0, slutt > 0 ? slutt : 1200);
      const linjer = [...tekstHtml.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/g)].map((x) => strip(x[2])).filter(Boolean);
      if (!tittel || tittel.length > 70) continue;
      // studieheftet: bare skisser med en tydelig overskrift
      if (pre === "hefte" && (/^(eksempel|ulempe|nivå|fallende|obs)/i.test(tittel) || tittel.split(" ").length < 2)) continue;
      const t = tittel.toLowerCase();
      const regel = REGLER.find(([r]) => r.test(t.replace(/^\d+(\.\d+)?\.?\s*/, "")) || r.test(t));
      const tema = regel?.[1] || stdTema || "kalibrering";
      const ord = [...new Set([...(regel?.[2] || []), ...t.replace(/[()–,:]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !stopp.has(w) && !/^\d/.test(w))])];
      out.push({
        id: `${pre}-${n}`,
        kilde: fil,
        tittel: tittel.replace(/^\d+(\.\d+)*\.?\s+/, ""),
        tema,
        ord,
        tekst: linjer.slice(0, 8),
        svg: rens(m[0], css).replace(/var\((--[\w-]+)\)/g, (_, v) => vars[v] || "#333"),
      });
    }
  }
  // Fjern nesten-duplikater (samme tittel fra studieheftet når arket har den)
  const seen = new Set();
  cache = out.filter((f) => {
    const k = f.tittel.toLowerCase().replace(/[^a-zæøå]/g, "");
    if (f.id.startsWith("hefte") && seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return cache;
}

// Kort liste til læreren: id + tittel (svg sendes ikke til Claude)
export function figureCatalog() {
  return loadFigures().map((f) => `${f.id}: ${f.tittel}`).join("\n");
}
