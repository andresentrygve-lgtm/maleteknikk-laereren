// Demo-modus: brukes når ANTHROPIC_API_KEY mangler eller MOCK_CLAUDE=1.
// Gir faste eksempelsvar så du kan prøve hele appen uten å bruke penger.
const zero = { usd: 0, nok: 0, tokens: { inn: 0, ut: 0, cacheSkriv: 0, cacheLes: 0 }, demo: true };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Del en fasit-tekst i setninger (beholder formler)
const sentences = (txt = "") => String(txt).split(/(?<=[.!?])\s+(?=[A-ZÆØÅ*$0-9(])/).map((x) => x.trim()).filter(Boolean);
const FALLGRUVER = { tank: ["kg/l → kg/m³ (× 1000)", "Maks fyllnivå: trekk fra avstanden fra toppen"], temperatur: ["K → °C før Pt100-formelen", "Skriv hvilken α du bruker"], niva: ["Tetthet i kg/m³", "Nullpunktforskyvning når måleren står under zero"], kalibrering: ["Span = øvre målegrense (gir 20 mA)", "Negativ zero: minus minus blir pluss"], stromning: ["mm → m før arealet regnes ut", "Tetthet er lurefelle i tømmetid-oppgaver"] };

export async function transcribe({ images, parts }) {
  await wait(600);
  // Demo: «leser» et typisk studentsvar bygd på fasiten til oppgaven du jobber med
  const tekst = parts?.length
    ? parts.map((p) => `**${p.id})** ${sentences(p.fasit).slice(0, 2).join(" ")}`).join("\n\n")
    : `$$I = \\frac{16}{20} \\cdot (28 - 15) + 4 = 14{,}4\\ \\text{mA}$$`;
  return {
    data: {
      tekst: `${tekst}\n\n*(Demo-modus: eksempeltekst, ikke det du skrev. ${images.length} side(r) mottatt.)*`,
      skisser: parts?.some((p) => p.tegnOgForklar) ? [{ beskrivelse: "Skisse av målemetoden med transmitter som sender 4–20 mA." }] : [],
      usikre_steder: ["Demo-modus – med API-nøkkel i .env leses det du faktisk skrev."],
    },
    cost: zero,
  };
}

export async function grade({ parts }) {
  await wait(800);
  const deler = parts.map((p, i) => {
    const st = sentences(p.fasit).slice(0, 3);
    const steg = st.map((x, j) => ({ tekst: x.length > 160 ? x.slice(0, 157) + " …" : x, status: j < 2 || i === 0 ? "ok" : "mangler" }));
    if (!steg.length) steg.push({ tekst: "Svaret er vurdert.", status: "ok" });
    const ok = steg.filter((x) => x.status === "ok").length / steg.length;
    const poeng = Math.round(p.maks * (i === 0 ? 1 : Math.max(0.5, ok)) * 2) / 2;
    return {
      id: p.id,
      tittel: p.tekst.split("\n")[0].replace(/\*\*/g, "").slice(0, 80),
      poeng, maks: p.maks,
      status: poeng === p.maks ? "riktig" : "delvis",
      steg,
      kommentar: poeng === p.maks ? "Fint – alle stegene er med." : "Ta med det siste steget for full uttelling.",
    };
  });
  const poeng = deler.reduce((s, d) => s + d.poeng, 0);
  const maks = deler.reduce((s, d) => s + d.maks, 0);
  const tema = parts.find((p) => p.tema)?.tema;
  return {
    data: {
      poeng, maks,
      oppsummering: "**Demo-modus:** slik ser rettingen ut. Med API-nøkkel rettes det du faktisk skrev, steg for steg.",
      deler,
      seks_punkter: parts.some((p) => p.tegnOgForklar) ? [
        { punkt: "Navn", status: "ok", kommentar: "Navnet er med." },
        { punkt: "Grunnleggende virkemåte", status: "ok", kommentar: "" },
        { punkt: "Hvordan metoden fungerer", status: "svak", kommentar: "Forklar veien fra måling til 4–20 mA." },
        { punkt: "Instrumenter/komponenter", status: "ok", kommentar: "" },
        { punkt: "Plassering", status: "mangler", kommentar: "Hvor sitter måleren?" },
        { punkt: "Fordeler/ulemper", status: "svak", kommentar: "Nevn minst to av hver." },
      ] : [],
      fallgruver: FALLGRUVER[tema] || ["Ta med enheter i hvert steg"],
      neste_steg: "Regn en ny variant med andre tall – trykk «Nye tall» på oppgaven.",
    },
    cost: zero,
  };
}

export async function chatStream({ onText }) {
  const reply = `*(Demo-modus – legg inn API-nøkkel for ekte svar.)*\n\n**Hydrostatisk trykk** er trykket fra en væske i ro på grunn av tyngden av væsken over målepunktet:\n\n$$p = \\rho \\cdot g \\cdot h$$\n\n[[fig:niva-1]]\n\n**Eksempel:** $h = 10\\ \\text{m}$, $\\rho = 1063\\ \\text{kg/m}^3$: $p = 1063 \\cdot 9{,}81 \\cdot 10 = 104\\,280\\ \\text{Pa}$.\n\n**Kontrollspørsmål:** Hva skjer med trykket i bunnen hvis tanken er dobbelt så bred, men like høy?`;
  for (const chunk of reply.match(/[\s\S]{1,24}/g)) {
    onText(chunk);
    await wait(15);
  }
  return { cost: zero };
}
