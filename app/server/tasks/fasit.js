// Felles fasit-tekster og hjelpere for oppgavene (fra notater/03_begreper.md).
export const t = String.raw;

// Gjenbrukbare fasit-tekster for begreper (fra notater/03_begreper.md)
export const BEGREP_FASIT = {
  hart: t`**HART** = Highway Addressable Remote Transducer, utviklet av Rosemount midt på 80-tallet. Et digitalt signal legges **oppå** det analoge 4–20 mA-signalet med signalmodulering (FSK): 1200 Hz = 1, 2200 Hz = 0. Middelverdien er null, så det analoge signalet påvirkes ikke. Brukes til å lese/stille instrumentet (range, enhet, demping), diagnose og ekstra måleverdier via HART-kommunikator eller styresystem – på de samme to lederne. Skisse: 4–20 mA-kurve med sinusbølger oppå.`,
  dodtid: t`**Dødtid** er tiden fra en endring skjer i prosessen til målingen (eller prosessen) **begynner** å reagere – i dødtiden skjer ingenting på målingen. Årsaker: transport av mediet, lang avstand i rør, beskyttelsesrør, prøvetaking. Forskjell fra tidskonstant/termisk treghet (hvor fort målingen stiger etter at den har begynt, τ = 63 %). Dødtid gjør regulering vanskelig – plasser føleren nær stedet endringen skjer. Skisse: sprangrespons med flat del før kurven stiger.`,
  overtrykk: t`**Overtrykk** (baro/barg) er trykk **over** atmosfæretrykket – det vanlige manometre viser. $p_{abs} = p_{over} + p_{atm}$ (≈ 1,013 bar). Eks.: 3 baro ≈ 4,0 bara. Skisse: akse med vakuum (0), atmosfæretrykk og målt trykk, overtrykk målt fra atmosfærelinjen.`,
  absolutt: t`**Absolutttrykk** (bara) er trykk målt fra absolutt vakuum (0 Pa). Brukes der atmosfæretrykket ikke må påvirke målingen (f.eks. barometer, vakuumprosesser). $p_{abs} = p_{over} + p_{atm}$. Skisse: trykkakse fra 0 (vakuum).`,
  undertrykk: t`**Undertrykk** er trykk **under** atmosfæretrykket (delvis vakuum), f.eks. sug i en pumpe eller i et avtrekk. Måles fra atmosfæretrykket og nedover. Skisse: trykkakse med atmosfærelinje og målt trykk under den.`,
  differansetrykk: t`**Differansetrykk** er forskjellen mellom to trykk: $\Delta p = p_1 - p_2$. Måles med d/p-celle (HP- og LP-side mot hver sin side av en membran). Brukes til nivå (lukket tank), strømning (måleskive/venturi) og trykkfall over filter. Skisse: d/p-celle med HP og LP.`,
  hysterese: t`**Hysterese** er at instrumentet viser **forskjellig verdi for samme inngang** avhengig av om inngangen **stiger** eller **faller**. Årsak: friksjon, slakk og elastisitet i mekaniske deler (membran, belg, ledd). Hysteresefeilen = største forskjell mellom stigende og fallende kurve, i % av måleomfanget. Derfor kalibreres det på stigende og fallende verdi (0–25–50–75–100 % og tilbake). Skisse: to kurver (opp/ned) med et gap.`,
  sporbarhet: t`**Sporbarhet** betyr at et måleresultat kan knyttes til en nasjonal/internasjonal standard gjennom en **ubrutt kjede av kalibreringer** der hvert ledd har kjent usikkerhet. Instrumentet kalibreres mot en referanse ca. **10 ganger mer nøyaktig**, som igjen er kalibrert mot noe bedre – helt opp til Justervesenet. Dokumenteres med kalibreringsbevis. Skisse: kjede/pyramide fra instrument opp til nasjonal standard.`,
  kalibrering: t`**Kalibrere = kontrollere:** sammenligne instrumentet med en referanse (ca. 10× mer nøyaktig) på stigende og fallende verdi (0, 25, 50, 75, 100 %) og dokumentere avviket i et kalibreringsbevis – ingenting endres. **Justere = korrigere:** er avviket utenfor toleransen, stilles zero og span inn så instrumentet måler riktig, og så kalibreres det på nytt.`,
  noyaktighet: t`**Målenøyaktighet** er hvor nær målt verdi er den sanne verdien. Ingen måling er helt riktig (toleranser, slitasje, hysterese, linearitet, temperatur). Oppgis ofte i % av måleomfanget: $\text{Nøyaktighet} = \frac{\text{avvik}}{\text{måleomfang}} \cdot 100\,\%$. Eks.: 0,05 bar/20 bar = 0,25 %. Total feil kan regnes med RSS: $e_{tot} = \sqrt{e_1^2 + e_2^2 + e_3^2}$. Relaterte begreper: repeterbarhet, linearitet, oppløsning.`,
  reynolds: t`**Reynolds tall** er et dimensjonsløst tall som forteller om strømningen er **laminær** (lagvis) eller **turbulent** (virvler): $Re = \frac{\rho v D}{\mu}$. $Re < 2000$ laminær, 2000–4000 overgang, $Re > 4000$ turbulent. Viktig fordi mange strømningsmålere (måleskive, vortex, turbin) krever turbulent strømning. Eks.: vann, 2 m/s, D = 0,1 m: Re = 200 000 → turbulent.`,
  range: t`**Range** = største måleomfang instrumentet *kan* stilles inn på (står på typeskiltet), f.eks. 0–50 bar.`,
  span: t`**Span** = ØVRE målegrense – verdien som gir **20 mA** (f.eks. 35 bar). (I engelske datablad betyr «span» ofte måleomfanget.)`,
  zero: t`**Zero** = nedre målegrense / kalibrert nullpunkt – verdien som gir **4 mA** (f.eks. 15 bar).`,
  opplosning: t`**Oppløsning** er den **minste endringen** i måleverdien som instrumentet kan registrere eller vise. Eks.: tommestokk 1 mm, display med én desimal 0,1, 12-bit A/D deler måleomfanget i 4096 trinn (0–10 bar: 0,0024 bar per trinn). Høy oppløsning ≠ høy nøyaktighet.`,
  formel: t`Utgangssignal = signalet ut fra måleomformeren (mA). Signalomfang = 20 − 4 = 16 mA. Måleomfang = Span − Zero. Signalomfang/Måleomfang = forsterkningen (stigningstallet, mA per enhet). Målt verdi = prosessverdien nå. Målenullpunkt = Zero (gir 4 mA). Målt verdi − målenullpunkt = hvor langt over nullpunktet målingen er. Signalnullpunkt = 4 mA («levende null»). Eks.: 15–35 bar, 28 bar → $\frac{16}{20}(28-15)+4 = 14{,}4$ mA.`,
};

export const SEKS = "Svar med de 6 punktene: navn · grunnleggende virkemåte · hvordan metoden fungerer · instrumenter/komponenter · plassering · fordeler/ulemper. Tegn en skisse.";

export const begrep = (id, navn, key, maks = 5, tema = "kalibrering") => ({
  id, tekst: `Tegn og forklar: **${navn}**`, maks, tema, fasit: BEGREP_FASIT[key],
  hint: [`Start med en definisjon i én setning. Hva er ${navn.toLowerCase()} i praksis?`, "Ta med årsak/bruk, et eksempel og en liten skisse. Teorioppgaver skal besvares utfyllende."],
});

