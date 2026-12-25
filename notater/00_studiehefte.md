# Instrumentering og måleteknikk – studiehefte

Oppsummering av kapittel 7–11 (Darre & Skaraas, *Automatiseringssystemer 1*), formelsamling med tegninger, kalkulatorer og øvingsoppgaver.

[Start](#start) [7 Nøyaktighet](#kap7) [8 Trykk](#trykk) [9 Nivå](#niva) [10 Temperatur](#temp) [11 Gjennomstrømning](#flow) [Formelsamling](#formler) [Kalkulatorer](#kalk) [Øving](#oving)

## Slik bruker du heftet

Faget er 5 studiepoeng (ca. 140 timer, hvorav 117 er selvstudium). Pensum er kapittel 7–11 i læreboka, pluss noen temaer fra kapittel 5 og 6. Dette heftet er en **støtte** til boka – sidetallene som står oppgitt viser hvor du leser mer.

**Det viktigste å vite om vurderingen**

- Innleveringen må ha minst **60 % riktig** for å bli godkjent, og den må være godkjent for at karakteren på sluttprøven skal gjelde.
- Sluttprøven vurderes A–F. Grenser: A 95 %, B 85 %, C 65 %, D 50 %, E 35 %.
- Hjelpemidler på sluttprøven: **kalkulator og formelsamlingen på boklisten**. Lærerens egne formler (de som står i fanen [Formelsamling](#formler)) står ikke alle i den – lær dem!
- Teorioppgaver skal besvares **utfyllende**.

### Pensum i korte trekk

| Kapittel | Tema                           | Du må kunne                                                                                                                        |
|----------|--------------------------------|------------------------------------------------------------------------------------------------------------------------------------|
| 7        | Målenøyaktighet og kalibrering | Kalibrering vs. justering, sporbarhet, hysterese, linearitet, range/zero/span, regne utgangssignal (4–20 mA), total målefeil (RSS) |
| 8        | Trykk                          | p = F/A, trykkenheter og omregning, trykkreferanser, d/p-celle, måleelementer                                                      |
| 9        | Nivå                           | Hydrostatisk måling (p = ρgh), d/p-celle på lukket tank, boblerør, radar, ultralyd, veiing m.m.                                    |
| 10       | Temperatur                     | °C ↔ K, termoelement, Pt100, 2/3/4-leder, termisk treghet, IR                                                                      |
| 11       | Gjennomstrømning               | q = A·v, ṁ = q·ρ, Reynolds tall, Bernoulli, måleskive, magnetisk, vortex, coriolis, ultralyd                                       |
| 5 og 6   | Selvstudium                    | OSI-modellen, signalmodulering, HART, standardsignaler (4–20 mA, 0,2–1 bar)                                                        |

### Mal: slik beskriver du en målemetode på prøven

Læreren ber om dette fast oppsett når du skal «tegne og forklare en målemetode». Bruk det hver gang – da får du med alt som gir poeng.

1.  **Navnet på metoden** (f.eks. «hydrostatisk nivåmåling med d/p-celle»).
2.  **Instrumenter og komponenter** som inngår (transmitter, impulsrør, manifold, måleomformer, kabel …).
3.  **Hvor instrumentet er plassert** (bunn av tank, i toppen, i røret, før/etter ventil …).
4.  **Grunnleggende virkemåte** for instrumentet (fysikken: trykk, refleksjon, induksjon …).
5.  **Hvordan målemetoden fungerer** (fra prosessverdi til 4–20 mA-signal).
6.  **Fordeler og ulemper** – og om metoden passer i akkurat denne situasjonen.

Tips: Tegn alltid en enkel skisse med tank/rør, instrumentet og signalet ut. Sett navn på delene i tegningen.

### Foreslått studieplan

1.  Les kap. 7 og lær 4–20 mA-formelen. Gjør oppgave 1–4 under [Øving](#oving).
2.  Kap. 8 trykk: enheter, referanser og d/p-cellen.
3.  Kap. 9 nivå: tegn hver metode selv (åpen tank, lukket tank, boblerør, radar).
4.  Kap. 10 temperatur: termoelement vs. Pt100 – lag en sammenligningstabell.
5.  Kap. 11 gjennomstrømning: regn q = A·v og fylletid for tanker.
6.  Selvstudium kap. 5 og 6: HART og standardsignaler.
7.  Ta sluttprøven fra 2 BAN 25 (finnes under Øving) med kun kalkulator og formelsamling.
8.  Gå gjennom det du bommet på – og repeter metodebeskrivelsene.

## Kapittel 7 – Målenøyaktighet og kalibrering

Hele kapittelet er pensum. Kjernen: **en måling viser aldri den faktiske verdien**, bare en tilnærmet verdi. Alle instrumenter har avvik på grunn av toleranser og slitasje.

### Kalibrering og justering (s. 204–207, 219–225)

#### Kalibrere = kontrollere

Du sammenligner ditt instrument med et **referanseinstrument som er ca. 10 ganger mer nøyaktig**. Du måler på **stigende og fallende** verdi (typisk 0, 25, 50, 75 og 100 %). Avvikene dokumenteres i et kalibreringsbevis. Kalibrering endrer *ingenting* på instrumentet.

#### Justere = korrigere

Hvis avviket er utenfor instrumentets toleranse, må instrumentet **justeres** (stille zero og span) slik at målingene kommer innenfor. Etter justering kalibrerer du på nytt for å dokumentere resultatet.

**Sporbarhet (s. 204, 206)**Et kalibrert instrument er sporbart når det finnes en **ubrutt kjede av kalibreringer** – hver med kjent usikkerhet – tilbake til en nasjonal eller internasjonal standard (i Norge: Justervesenet). Referanseinstrumentet ditt må selv være kalibrert mot noe enda bedre, og så videre.

### Begreper for nøyaktighet (s. 208–212)

| Begrep               | Forklaring                                                                                                                                               |
|----------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| Målenøyaktighet      | Hvor nær den målte verdien er den sanne verdien. Oppgis ofte i % av måleomfanget.                                                                        |
| Oppløsningsevne      | Den minste endringen instrumentet kan vise (f.eks. 1 mm på en tommestokk).                                                                               |
| Repeterbarhet        | Hvor likt instrumentet viser når du måler samme verdi flere ganger under like forhold.                                                                   |
| Hysterese            | Forskjellen i visning for samme inngangsverdi avhengig av om du kommer fra **stigende** eller **fallende** side. Skyldes friksjon, slakk og elastisitet. |
| Linearitet           | Hvor godt utgangen følger en rett linje mellom nullpunkt og øvre grense.                                                                                 |
| Dynamisk nøyaktighet | Hvor raskt instrumentet følger en endring (termisk treghet, dødtid). Et termometer viser ikke ny temperatur med en gang.                                 |

Samme inngang gir ulik utgang avhengig av retning. Derfor kalibreres det både stigende og fallende.

Linearitetsavvik = hvor mye den virkelige kurven bøyer seg bort fra den rette linjen.

### Måleområde, måleomfang – Zero, Span og Range (s. 213–216, fig. 7.15)

Dette **må** du kunne. Læreren og lysbildene bruker denne betydningen av ordene:

| Ord              | Betydning                                            | Eksempel (0–50 bar instrument, stilt inn 15–35 bar) |
|------------------|------------------------------------------------------|-----------------------------------------------------|
| **Range**        | Største måleomfang instrumentet *kan* stilles inn på | 0 → 50 bar                                          |
| **Måleområde**   | Området instrumentet er *stilt inn* for (fra–til)    | 15 → 35 bar                                         |
| **Måleomfang**   | Størrelsen på måleområdet: øvre − nedre grense       | 35 − 15 = 20 bar                                    |
| **Zero**         | Nedre målegrense (kalibrert nullpunkt) → gir 4 mA    | 15 bar                                              |
| **Span**         | Øvre målegrense → gir 20 mA                          | 35 bar                                              |
| **Signalomfang** | Størrelsen på utgangssignalet                        | 20 − 4 = 16 mA                                      |

**Obs – ordet «span»**I lærerens fasit og lysbilder betyr Span *øvre målegrense* (35 bar). I mange engelske datablad betyr «span» i stedet selve måleomfanget (20 bar). Bruk lærerens betydning på prøven, men vit at begge finnes.

Instrumentet kan måle 0–50 bar (range), men er stilt inn på 15–35 bar.

Utgangen er en rett linje. Formelen under finner et hvilket som helst punkt på linjen.

### Utgangssignal fra måleomformer (ikke i boka!)

\\ \text{Utgangssignal} = \frac{\text{Signalomfang}}{\text{Måleomfang}}\cdot(\text{Målt verdi} - \text{Målenullpunkt}) + \text{Signalnullpunkt} \\

**Eksempel (fra sluttprøven 2 BAN 25)** Instrument stilt inn 15–35 bar, utgang 4–20 mA. Trykket er 28 bar. \\ I = \frac{16\\ \text{mA}}{20\\ \text{bar}}\cdot(28-15)\\ \text{bar} + 4\\ \text{mA} = 0{,}8\cdot 13 + 4 = 14{,}4\\ \text{mA} \\

### Total målefeil – root-sum-square (s. 217–219)

En målesløyfe har flere komponenter som hver har sin feil (transmitter, kort i PLS, skjerm …). Feilene er uavhengige og trekker ikke alltid samme vei, så vi legger dem ikke rett sammen. Vi bruker RSS:

\\ e\_{tot} = \sqrt{e_1^2 + e_2^2 + e_3^2 + \dots} \\

**Eksempel** Transmitter ±0,1 %, analog inngang ±0,2 %, skjerm ±0,05 %. \\ e\_{tot}=\sqrt{0{,}1^2+0{,}2^2+0{,}05^2}=\sqrt{0{,}0525}=\pm0{,}23\\ \\ \\ (Lagt rett sammen ville det blitt 0,35 % – altfor pessimistisk.)

### Dokumentasjon av kalibrering

Avviket regnes i prosent av signalomfanget (16 mA). Eksempel fra lysbildene: ved 0 % skal utgangen være 4,000 mA, men instrumentet viser 3,950 mA.

\\ \text{Avvik} = \frac{3{,}950-4{,}000}{16}\cdot 100\\ \\ = -0{,}3125\\ \\ \\

### Standardsignaler og HART (selvstudium kap. 5 og 6)

#### Standardsignaler (fig. 6.23, s. 189)

- **4–20 mA** strøm – det vanligste
- **0,2–1 bar** pneumatisk
- 1–5 V og 0(2)–10 V

Signalene starter **ikke på 0** («levende null»): da ser systemet forskjell på 0 % måling og brudd på kabel eller luftrør (0 mA = feil).

#### HART

Highway Addressable Remote Transducer, utviklet av Rosemount på 80-tallet. Et digitalt signal legges **oppå** det analoge 4–20 mA-signalet (signalmodulering/FSK): **1200 Hz = 1** og **2200 Hz = 0**. Det analoge signalet påvirkes ikke, og du kan lese/stille instrumentet med en HART-kommunikator.

**OSI-modellen (s. 155):** 7 lag for datakommunikasjon – fysisk, datalink, nettverk, transport, sesjon, presentasjon, applikasjon. **Historikk:** «automasjon» (Ford, 1946), releestyring, første PLS Modicon 084 (1968, Dick Morley, for GM).

## Kapittel 8 – Måle trykk

Hele kapittelet er pensum. Du skal kunne beregne trykk, regne om enheter, forklare d/p-cellen og vurdere målemetoder.

### Trykk er kraft per areal

\\ p = \frac{F}{A} \qquad F = p\cdot A \qquad p=\rho g h \\

p = trykk (Pa = N/m²) · F = kraft (N) · A = areal (m²) · ρ = tetthet (kg/m³) · g = 9,81 m/s² · h = høyde (m)

1 N på 1 m² = 1 Pa. Samme kraft på 1 mm² = 1 MPa = 10 bar.

**Eksempel** 10 bar virker på et stempel med d = 50 mm. Hvor stor er kraften? \\ A=\frac{\pi\cdot0{,}05^2}{4}=1{,}963\cdot10^{-3}\\ \text{m}^2 \qquad F=p\cdot A=10^6\\ \text{Pa}\cdot1{,}963\cdot10^{-3}\\ \text{m}^2=1963\\ \text{N} \\

### Trykkenheter (s. 236–238, tabell 8.14)

| Enhet                      | = Pa               | = bar                     |
|----------------------------|--------------------|---------------------------|
| 1 Pa (N/m²)                | 1                  | 10⁻⁵                      |
| 1 bar                      | 100 000 (=100 kPa) | 1                         |
| 1 at (kp/cm²)              | 98 066,5           | 0,981                     |
| 1 atm (standard atmosfære) | 101 325            | 1,013                     |
| 1 mmHg (torr)              | 133,3              | 1,333·10⁻³                |
| 1 psi                      | 6 895              | 0,0689 (1 bar ≈ 14,5 psi) |
| 1 mm vannsøyle             | 9,81               | 9,81·10⁻⁵                 |

**Obs – skrivefeil i studieveiledningen**Der står det «1 bar = 100 000 kPa». Riktig er **1 bar = 100 000 Pa = 100 kPa**. For oss er 1 at ≈ 1 bar nøyaktig nok.

### Trykkreferanser (fig. 8.15, s. 238)

bara = absolutt trykk (fra vakuum) · baro/barg = overtrykk (fra atmosfæren) · Δp = differansetrykk.

\\ p\_{abs} = p\_{over} + p\_{atm} \qquad \Delta p = p_1 - p_2 \\

**Eksempel** Et manometer viser 3 baro. Absolutt trykk = 3 + 1,013 ≈ 4,01 bara.

### Måleelementer

| Element    | Virkemåte                                                                                                   | Typisk bruk                                           |
|------------|-------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| Bourdonrør | Bøyd, flatt rør (C-form) som retter seg ut når trykket øker; bevegelsen driver en viser.                    | Lokale manometre                                      |
| Membran    | Tynn plate som bøyer seg med trykket.                                                                       | Lave trykk, aggressive medier, isolasjon i d/p-celler |
| Belg       | Trekkspill-formet element som strekker seg.                                                                 | Lave trykk, pressostater                              |
| Kapasitiv  | Membran mellom to kondensatorplater. Avstanden l endres → kapasitansen endres: \\C=\varepsilon\frac{A}{l}\\ | Moderne transmittere, d/p-celler                      |
| Strekklapp | Tynn leder som får større resistans når den strekkes (\\R=\rho l/A\\). Måles i Wheatstone-bro.              | Trykkgivere, veieceller                               |

### D/p-cellen (differansetrykkcelle)

Trykket på høytrykkssiden (HP) og lavtrykkssiden (LP) virker mot hver sin side av membranen. Membranen beveger seg med Δp = p₁ − p₂.

**Oppbygning:** To kamre fylt med silikonolje, skilt av en målemembran. Ytterst sitter isolasjonsmembraner som tåler prosessmediet. Bevegelsen av målemembranen måles som endring i kapasitans (eller resistans) og gjøres om til 4–20 mA.

**Brukes til:**

- **Trykk** (LP-siden åpen mot atmosfæren gir overtrykk)
- **Nivå** i åpne og lukkede tanker
- **Gjennomstrømning** over måleskive, venturi, pitotrør
- Trykkfall over filter eller ventil (f.eks. for å hindre flashing)

**Manifold (3-ventils):** HP-ventil, LP-ventil og utjevningsventil. Ved idriftsetting: utjevning åpen → åpne HP → steng utjevning → åpne LP. Da blir cellen aldri utsatt for fullt trykk på bare én side.

**Static pressure effect:** Høyt statisk trykk på begge sider kan gi en liten nullpunktforskyvning. Står i databladet.

### Pressostater og annet

- **Pressostat** = trykkbryter. Gir av/på-signal ved et settpunkt, med en hysterese (dødbånd) så den ikke «klaprer».
- **2 av 3 (2oo3)**: tre pressostater der minst to må løse ut før anlegget stoppes. Gir både sikkerhet og færre falske stopp.
- **Programmerbare instrumenter / HART**: range, demping og enhet stilles digitalt.
- **Montasje**: feltskap, impulsrør med fall, dempere mot pulsering, sifong ved damp.
- **Instrumentdata i datablad:** oppløsning, hysterese, linearitet, static pressure effect, stabilitet, temperatureffekt og maks last (R_(maks) i sløyfen).

## Kapittel 9 – Måle nivå

Nivå kan måles **kontinuerlig** (hele tiden, gir 4–20 mA) eller som **grenseverdi** (av/på ved høyt eller lavt nivå). Velg metode ut fra medium, tank (åpen/lukket), trykk, temperatur, skum, damp og nøyaktighetskrav.

### Hydrostatisk nivåmåling

Væsken over måleren gir et trykk: \\p=\rho g h\\. Kjenner vi tettheten ρ, kan vi regne ut nivået: \\h = \frac{p}{\rho g}\\. **Ulempe:** endres tettheten (temperatur, blanding), blir nivået feil.

Trykktransmitteren (PT) i bunnen måler overtrykk. Nivået regnes fra senteret på målepunktet.

HP-siden kobles i bunnen, LP-siden i toppen. Gasstrykket virker på begge sider og trekkes fra.

\\ h=\frac{p_h-p_l}{\rho g} \\

**Eksempel (fra web-timen)** Sjøvann ρ = 1025 kg/m³, nivå 2,5 m: \\p=1025\cdot9{,}81\cdot2{,}5=25\\140\\ \text{Pa}=25{,}14\\ \text{kPa}\\. Væske med ρ = 1250 kg/m³ og h = 3,5 m: \\p=1250\cdot9{,}81\cdot3{,}5=42{,}92\\ \text{kPa}\\.

- **Tørt referanseben:** LP-røret er fylt med gass. Kondens i røret gir feil – må dreneres.
- **Vått referanseben:** LP-røret er fylt med væske (f.eks. ved damp). Gir et konstant mottrykk som kompenseres ved å forskyve nullpunktet (undertrykk/«suppression/elevation»).
- **Remote seal** (fjernmembran med kapillarrør): når mediet er varmt, aggressivt, tyktflytende eller kan størkne. Instrumentet holdes unna prosessen.
- **Nedsenkbar trykktransmitter**: senkes ned i brønner, pumpegroper og magasiner. Referanse til atmosfæren går gjennom et rør i kabelen (IP68).

### Boblerør (indirekte hydrostatisk)

Luft presses ut av røret. Trykket som trengs for å presse ut boblene = væsketrykket ρgh ved rørenden.

**Fordeler:** instrumentet er ikke i kontakt med væsken – fint for slam, aggressive og forurensede medier. Enkelt og billig.

**Ulemper:** bruker luft hele tiden, avhengig av tetthet, røret kan gro igjen.

#### Fortrengningsmåler (oppdrift)

Et legeme henger i væsken. Oppdriften (Arkimedes: \\F=\rho g V\_{fortrengt}\\) øker med nivået, og kraften måles. Brukes også til å måle **skilleflate** mellom to væsker (f.eks. olje/vann i separator).

### Ultralyd og radar (refleksjon)

Signalet går ned, reflekteres fra overflaten og kommer tilbake. Tiden t er tur–retur, derfor deles på 2.

|             | Ultralyd                                           | Radar                                                                  |
|-------------|----------------------------------------------------|------------------------------------------------------------------------|
| Signal      | Lyd (trenger luft/gass)                            | Mikrobølger (elektromagnetisk)                                         |
| Påvirkes av | Temperatur (lydhastighet), damp, skum, støv, trykk | Lite påvirket av temp., trykk og damp. Skum og lav ε kan gi svakt ekko |
| Fordeler    | Berøringsfri, rimelig                              | Berøringsfri, nøyaktig, robust                                         |
| Ulemper     | Dødsone nær giveren, ikke for vakuum               | Dyrere                                                                 |

**Guided radar (bølgeleder):** pulsen følger en stav eller wire ned i tanken – godt ved skum, turbulens, trange tanker og skilleflater. **Radar i åpne renner** brukes i vann- og avløpsanlegg.

**Eksempel** Radar i en 6 m høy tank. Signalet bruker 26,7 ns tur–retur. \\a=\frac{3\cdot10^8\cdot26{,}7\cdot10^{-9}}{2}=4{,}0\\ \text{m}\\, så \\h=6-4=2{,}0\\ \text{m}\\.

### Andre nivåmetoder

| Metode                            | Virkemåte                                                                                                             | Fordeler                                 | Ulemper                                          |
|-----------------------------------|-----------------------------------------------------------------------------------------------------------------------|------------------------------------------|--------------------------------------------------|
| Kapasitiv                         | En stav og tankveggen danner en kondensator. Væsken har annen ε enn luft, så \\C=\varepsilon A/l\\ endres med nivået. | Ingen bevegelige deler, også pulver      | Avhengig av mediets ε, belegg på staven gir feil |
| Veiing                            | Tanken står på veieceller (strekklapper). Måler **masse**.                                                            | Uavhengig av tetthet, skum, form på tank | Rør og tilkoblinger kan «bære» vekt, vind, dyrt  |
| Flottørbryter                     | Flottør med magnet slår en reed-bryter av/på.                                                                         | Enkel, billig, grenseverdi/alarm         | Bevegelige deler, kan sette seg fast             |
| Vibrasjon/resonans (stemmegaffel) | Gaffelen vibrerer på egenfrekvens; i væske endres frekvensen.                                                         | Robust grenseverdi, også i Ex-område     | Kun av/på                                        |
| Radioaktiv                        | Stråling gjennom tankveggen dempes av mediet.                                                                         | Helt berøringsfri, ekstreme prosesser    | Strålevern, strenge krav, dyrt                   |

## Kapittel 10 – Måle temperatur

Temperatur er et mål på hvor mye (bevegelses)energi det er i et stoff. Ved måling er det ikke bare *verdien* som er viktig, men også *hvor fort* den endrer seg.

### Temperaturskalaer (tabell 10.2)

\\ T\_{K} = t\_{°C} + 273{,}15 \approx t\_{°C}+273 \qquad t\_{°F}=1{,}8\cdot t\_{°C}+32 \\

- 0 K = det absolutte nullpunktet (−273,15 °C)
- 0 °C = 273 K (vann fryser)
- 100 °C = 373 K (vann koker ved 1 atm)
- En endring på 1 °C = en endring på 1 K

**Eksempel** 125 °C = 125 + 273 = 398 K. 250 K = 250 − 273 = −23 °C.

#### Selvstudium i kapittelet

- Varmegjennomgang (s. 283)
- Aggregattilstander (s. 284)
- Termisk treghet (s. 285)
- Dødtid (s. 288)
- Tre- og firelederkobling (s. 298–299)
- Automatisk temperaturkorrigering (s. 303)

### Termisk treghet og beskyttelsesrør

Følerelementet sitter som regel i et **beskyttelsesrør (lomme)** som beskytter mot trykk, korrosjon og gjør at føleren kan byttes uten å stoppe prosessen. Men lommen gjør målingen **tregere**. **Dødtid** er tiden fra en endring skjer til målingen begynner å reagere. **Tidskonstanten τ** er tiden det tar å nå 63 % av endringen.

### Termoelement

To ulike metaller sveiset sammen gir en spenning U når T₁ ≠ T₂ (Seebeck-effekten). T₁ = T₂ gir U = 0 V.

- Spenningen er liten, noen få µV per °C (type K ca. 41 µV/°C).
- Måler **forskjellen** mellom varmt og kaldt punkt. Måleomformeren måler temperaturen ved kaldt punkt og **kompenserer** (kaldpunktkompensering).
- **Kompensasjonskabel** må brukes fra termoelementet til måleomformeren – den har samme termoelektriske egenskaper. Vanlig kobberkabel gir et nytt «termoelement» og feil måling. Kablene har egne fargekoder, og polariteten må være riktig.
- Vanlige typer: **K** (NiCr–NiAl), **J** (Fe–CuNi), **T** (Cu–CuNi), **S** (PtRh–Pt for svært høye temp.). Spenningen leses fra tabell.

**Fordeler:** tåler høye temperaturer, robust, rask, billig. **Ulemper:** lavere nøyaktighet enn Pt100, liten spenning (støyfølsom), krever kompensasjonskabel og kaldpunktkompensering.

### Resistanstermometer – Pt100

Platina øker resistansen når temperaturen øker. Pt100 har **100 Ω ved 0 °C**.

\\ R_T = R_0(1+\alpha t) \qquad \alpha = 0{,}00385\\ \tfrac{1}{°\text{C}} \\

R₀ = 100 Ω (Pt100) · α = temperaturkoeffisient · t = temperatur i °C

**Eksempel** t = 100 °C: \\R=100(1+0{,}00385\cdot100)=138{,}5\\ \Omega\\. Motsatt: R = 119,25 Ω gir \\t=\frac{R/R_0-1}{\alpha}=\frac{0{,}1925}{0{,}00385}=50\\ °\text{C}\\.

Mer nøyaktig: \\R_t=R_0(1+\alpha t+\beta t^2)\\. (Læreren oppgir β = 0,58·10⁻⁶; i standarden er β negativ, −5,775·10⁻⁷. Bruk den enkle formelen med mindre oppgaven sier noe annet.)

Med 2-leder måles R_(Pt100) + 2·R_(L). Med 3-leder måles ledningsmotstanden og trekkes fra. 4-leder er mest nøyaktig.

**Eksempel – hvorfor 3-leder?** To ledere à 0,5 Ω gir 1 Ω ekstra. Pt100 endrer seg 0,385 Ω/°C, så feilen blir \\1/0{,}385 \approx 2{,}6\\ °\text{C}\\ med 2-leder!

**Pt100 fordeler:** nøyaktig, stabil, lineær. **Ulemper:** tåler lavere temperatur enn termoelement (ca. opp til 600 °C), tregere, ømfintlig for vibrasjon, ledningsmotstand må kompenseres.

### Andre temperaturmålere

| Type                 | Virkemåte                                                                                 | Bruk / merknad                                                              |
|----------------------|-------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------|
| Bimetall             | To metaller med ulik lengdeutvidelse er valset sammen og bøyer seg ved temperaturendring. | Lokale termometre, termostater                                              |
| Væskefylt termometer | Væske utvider seg i et rør/kapillar.                                                      | Lokal avlesning                                                             |
| Termostat            | Temperaturbryter: av/på ved settpunkt, med hysterese.                                     | Varmeovner, alarmer, vern                                                   |
| IR (infrarød)        | Måler varmestrålingen fra overflaten. Må stille riktig emissivitet.                       | Berøringsfri: motorlager, el-anlegg/tavler, kondenspotter, bevegelige deler |

**Ex-område:** temperaturmålesløyfer i eksplosjonsfarlige områder krever egensikker kobling (barriere/isolator) og godkjent utstyr.

## Kapittel 11 – Måle gjennomstrømning

Hele kapittelet er pensum. Grunnleggende fysikk (s. 316–322) er selvstudium. Måleenheter: s. 322–325.

### Volumstrøm og massestrøm

\\ \dot q = A\cdot v \qquad \dot m = \dot q\cdot\rho \\

q̇ = volumstrøm (m³/s) · A = rørets tverrsnitt (m²) · v = hastighet (m/s) · ṁ = massestrøm (kg/s)

### Laminær og turbulent strømning – Reynolds tall

\\ Re = \frac{\rho\\ v\\ D}{\mu} \\

ρ = tetthet · v = hastighet · D = rørdiameter · μ = dynamisk viskositet (Pa·s). Re har ingen enhet.

- Re \< 2000: **laminær** (lagvis, rolig)
- 2000–4000: overgang
- Re \> 4000: **turbulent** (virvler)

De fleste målere (måleskive, vortex, turbin) krever **turbulent** strømning og et jevnt strømningsprofil – derfor rette rørstrekk før og etter måleren.

**Eksempel** Vann (ρ = 1000, μ = 0,001 Pa·s), v = 2 m/s, D = 0,1 m: \\Re=\frac{1000\cdot2\cdot0{,}1}{0{,}001}=200\\000\\ → turbulent.

Pilene viser hastigheten tvers over røret.

### Bernoulli – statisk og dynamisk energi

Summen av statisk trykk og dynamisk trykk er konstant langs et rør (uten tap). Øker hastigheten, faller det statiske trykket. Dette er grunnlaget for måleskive, venturi og pitotrør.

\\ p_1+\tfrac12\rho v_1^2 = p_2+\tfrac12\rho v_2^2 \qquad A_1 v_1 = A_2 v_2 \\

### Differansetrykk-målere (kvadratisk måling)

\\ \dot q = k\sqrt{\frac{\Delta p}{\rho}}\quad\text{(lærerens ark)}\qquad\text{forenklet: } \dot q = k\sqrt{p_1-p_2} \\

**Kvadratisk sammenheng**Volumstrømmen er proporsjonal med **roten** av Δp. Dobbel strømning gir **fire ganger** så stor Δp. Ved 50 % strømning er Δp bare 25 % av maks – derfor blir målingen unøyaktig ved lav strømning. Måleomformeren (eller PLS-en) må ta kvadratroten.

Hullet i skiven gir innsnevring → høyere hastighet → lavere trykk etter skiven. Δp måles med d/p-celle.

Myk innsnevring og utvidelse gir lite permanent trykktap.

**Eksempel – venturi** Vann, d₁ = 100 mm, d₂ = 50 mm, v₁ = 2 m/s. Arealet blir 1/4, så \\v_2=4\cdot2=8\\ \text{m/s}\\. \\ \Delta p = \tfrac12\rho(v_2^2-v_1^2)=\tfrac12\cdot1000\cdot(64-4)=30\\000\\ \text{Pa}=30\\ \text{kPa}=0{,}3\\ \text{bar} \\

Røret som peker mot strømmen måler totaltrykk, hullet i veggen statisk trykk. Annubar = flere pitotrør i én stav som gir et gjennomsnitt.

\\ v=\sqrt{\frac{2}{\rho}(p_t-p_s)} \\

**Eksempel – luft** ρ = 1,2 kg/m³, \\p_t-p_s=150\\ \text{Pa}\\: \\v=\sqrt{\frac{2\cdot150}{1{,}2}}=15{,}8\\ \text{m/s}\\.

**Kompensering:** For gass og damp endres tettheten med trykk og temperatur. Multivariable målere måler Δp, statisk trykk og temperatur samtidig og regner ut korrigert strømning.

### Oversikt over målere

| Måler                | Virkemåte                                                               | Fordeler                                                                         | Ulemper / krav                                                                                                  |
|----------------------|-------------------------------------------------------------------------|----------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------|
| Måleskive            | Δp over innsnevring (Bernoulli)                                         | Billig, enkel, standardisert, ingen bevegelige deler                             | Stort permanent trykktap, kvadratisk (dårlig ved lav strømning), krever lange rette rørstrekk, slitasje på kant |
| Venturidyse          | Δp over myk innsnevring                                                 | Lite trykktap, tåler urent medium                                                | Dyr, lang og tung                                                                                               |
| Pitot / Annubar      | Totaltrykk − statisk trykk                                              | Lite trykktap, kan monteres i store rør                                          | Måler hastighet i ett (eller noen) punkt, kan tettes                                                            |
| Turbinmåler          | Turbinhjul roterer; turtall ∝ hastighet                                 | Nøyaktig, stort måleområde                                                       | Bevegelige deler (slitasje), kun rene medier                                                                    |
| Magnetisk (induktiv) | Faradays lov: ledende væske gjennom magnetfelt induserer spenning U ∝ v | Ingen trykktap, ingen bevegelige deler, tåler slam                               | Væsken **må være elektrisk ledende** – ikke gass, olje eller destillert vann. Røret må være fullt               |
| Vortex (virvelmåler) | Et legeme i røret lager virvler; frekvensen ∝ hastighet                 | Væske, gass og damp, ingen bevegelige deler                                      | Krever turbulent strømning, rette rørstrekk, ikke ved lav strømning                                             |
| Coriolis             | Vibrerende rør vris av massestrømmen; faseforskyvningen måles           | Måler **massestrøm direkte** og tetthet, svært nøyaktig, uavhengig av viskositet | Dyr, trykktap, vanskelig i store dimensjoner                                                                    |
| Ultralyd – gangtid   | Lyd sendes med og mot strømmen; tidsforskjellen ∝ hastighet             | Ingen trykktap, kan festes utenpå røret (clamp-on)                               | Rene væsker, påvirkes av bobler/partikler                                                                       |
| Ultralyd – doppler   | Frekvensforskyvning fra partikler/bobler                                | For forurensede væsker                                                           | Krever partikler, mindre nøyaktig                                                                               |
| Rotameter            | Flottør løftes i konisk rør                                             | Enkel, lokal avlesning, billig                                                   | Må stå loddrett, lite nøyaktig                                                                                  |
| Vekter               | Beholdervekt, transportbåndvekt, fallstrømvekt                          | For faste stoffer/pulver (næringsmiddel)                                         | Mekanisk følsom                                                                                                 |
| Strømningsvakt       | Av/på når strømning er over/under en grense                             | Vern av pumper, alarm                                                            | Kun grenseverdi                                                                                                 |

## Formelsamling med eksempler

Alle formlene fra lærerens formelark, ryddet og forklart – pluss noen ekstra som er nyttige. Formler merket lærerens ark står kanskje ikke i den offisielle formelsamlingen, så de må du kunne.

### 1. Utgangssignal fra måleomformer lærerens ark

\\ \text{Utgang} = \frac{\text{Signalomfang}}{\text{Måleomfang}}\cdot(\text{Målt verdi}-\text{Målenullpunkt})+\text{Signalnullpunkt} \\

Signalomfang = 20 − 4 = 16 mA · Måleomfang = øvre − nedre målegrense · Signalnullpunkt = 4 mA

**Eksempel** Nivåmåler 0–8 m, 4–20 mA. Nivået er 3 m. \\I=\frac{16}{8}(3-0)+4=10\\ \text{mA}\\.

### 2. Målt verdi fra signal (baklengs) lærerens ark

\\ \text{Målt verdi} = \frac{(\text{Utgang}-\text{Signalnullpunkt})\cdot\text{Måleomfang}}{\text{Signalomfang}}+\text{Målenullpunkt} \\

**Eksempel** Temperaturmåler 25–100 °C viser 12 mA. \\t=\frac{(12-4)\cdot75}{16}+25=62{,}5\\ °\text{C}\\ (stemmer med grafen på lysbildet).

### 3. Forsterkning lærerens ark

\\ \text{Forsterkning}=\frac{\text{Signalomfang}}{\text{Måleomfang}} \\

**Eksempel** 15–35 bar → 4–20 mA: \\\frac{16\\ \text{mA}}{20\\ \text{bar}}=0{,}8\\ \text{mA/bar}\\. Hver bar trykkøkning gir 0,8 mA mer.

### 4. Nøyaktighet i prosent lærerens ark

\\ \text{Nøyaktighet}=\frac{\text{avvik}}{\text{måleomfang}}\cdot100\\ \\ \\

**Eksempel** Måleomfang 20 bar, største avvik 0,05 bar: \\\frac{0{,}05}{20}\cdot100=0{,}25\\ \\\\.

### 5. Total målefeil (RSS)

\\ e\_{tot}=\sqrt{e_1^2+e_2^2+\dots+e_n^2} \\

**Eksempel** ±0,1 %, ±0,2 % og ±0,05 % → ±0,23 %.

### 6. Trykk lærerens ark

\\ p=\frac{F}{A}\qquad p=\rho g h\qquad p\_{abs}=p\_{over}+p\_{atm} \\

1 bar = 100 000 Pa = 100 kPa ≈ 14,5 psi · 1 atm = 1,013 bar · g = 9,81 m/s²

**Eksempel** Hva er trykket i bunnen av en 4 m høy vanntank (ρ = 1000)? \\p=1000\cdot9{,}81\cdot4=39\\240\\ \text{Pa}\approx0{,}39\\ \text{bar}\\. Tommelfingerregel: **10 m vann ≈ 1 bar**.

### 7. Nivå fra differansetrykk lærerens ark

\\ h=\frac{p_h-p_l}{\rho g} \\

p_(h) = trykk på høytrykkssiden (bunn) · p_(l) = trykk på lavtrykkssiden (topp)

**Eksempel** Lukket tank, p_(h) = 2,48 bar, p_(l) = 2 bar, ρ = 1040 kg/m³. \\ h=\frac{(2{,}48-2)\cdot10^5}{1040\cdot9{,}81}=\frac{48\\000}{10\\202}=4{,}70\\ \text{m} \\

### 8. Kapasitans lærerens ark

\\ C=\varepsilon\frac{A}{l}\qquad \varepsilon=\varepsilon_0\cdot\varepsilon_r \\

C = kapasitans (F) · A = plateareal (m²) · l = avstand mellom platene (m) · ε₀ = 8,85·10⁻¹² F/m · ε_(r) = relativ dielektrisitet (luft ≈ 1, vann ≈ 80)

**Trykk:** membranen flytter seg → l endres. **Nivå:** væske erstatter luft → ε endres.

### 9. Volumstrøm og massestrøm lærerens ark

\\ \dot q=A\cdot v=\frac{\pi d^2}{4}\cdot v\qquad \dot m=\dot q\cdot\rho\qquad t\_{fylle}=\frac{V}{\dot q} \\

**Eksempel (sluttprøven)** Innløp d = 75 mm, v = 2,6 m/s. \\ \dot q=\frac{\pi\cdot0{,}075^2}{4}\cdot2{,}6=11{,}49\cdot10^{-3}\\ \text{m}^3/\text{s} \\ Med ρ = 1125 kg/m³: \\\dot m=11{,}49\cdot10^{-3}\cdot1125=12{,}9\\ \text{kg/s}\\.

**Husk enhetene**mm → m (75 mm = 0,075 m). m³/s · 3600 = m³/h. 1 m³ = 1000 liter.

### 10. Reynolds tall lærerens ark

\\ Re=\frac{\rho v D}{\mu} \\

Under ca. 2000 laminær, over ca. 4000 turbulent.

**Eksempel** Olje ρ = 900, μ = 0,1 Pa·s, v = 1 m/s, D = 0,05 m: \\Re=\frac{900\cdot1\cdot0{,}05}{0{,}1}=450\\ → laminær. En vortexmåler vil ikke fungere her.

### 11. Bernoulli og kontinuitet lærerens ark

\\ p_1+\tfrac12\rho v_1^2=p_2+\tfrac12\rho v_2^2\qquad e=p+\tfrac12\rho v^2\qquad \Delta p=p_1-p_2 \\ \\ v_2=\sqrt{\frac{2\left(p_1+\frac{\rho}{2}v_1^2-p_2\right)}{\rho}}\qquad A_1v_1=A_2v_2 \\

**Eksempel** Vann, p₁ = 200 kPa, v₁ = 2 m/s, p₂ = 170 kPa. \\v_2=\sqrt{\frac{2(200\\000+500\cdot4-170\\000)}{1000}}=\sqrt{64}=8\\ \text{m/s}\\.

### 12. Differansetrykk-måling (kvadratisk) lærerens ark

\\ \dot q=k\sqrt{\frac{\Delta p}{\rho}} \qquad\Rightarrow\qquad \frac{\dot q_2}{\dot q_1}=\sqrt{\frac{\Delta p_2}{\Delta p_1}} \\

**Eksempel** Ved 100 m³/h er Δp = 400 mbar. Hva er Δp ved 50 m³/h? \\\Delta p_2=400\cdot(50/100)^2=100\\ \text{mbar}\\.

### 13. Gasshastighet med pitotrør lærerens ark

\\ v=\sqrt{\frac{2}{\rho}(p_t-p_s)} \\

**Eksempel** Luft ρ = 1,2 kg/m³, p_(t) − p_(s) = 150 Pa → v = 15,8 m/s.

### 14. Resistans og Pt100 lærerens ark

\\ R=\frac{\rho\\ l}{A}\qquad R_T=R_0(1+\alpha t)\qquad R_t=R_0(1+\alpha t+\beta t^2) \\

ρ her = resistivitet (Ω·m), ikke tetthet! · Pt100: R₀ = 100 Ω, α = 0,00385 /°C

**Eksempel** 80 °C: \\R=100(1+0{,}00385\cdot80)=130{,}8\\ \Omega\\.

### 15. Temperatur

\\ T_K=t\_{°C}+273\qquad t\_{°F}=1{,}8\\t\_{°C}+32 \\

### 16. Geometri lærerens ark

\\ A=\pi r^2=\frac{\pi d^2}{4}\qquad V=A\cdot h\qquad O=2\pi r=\pi d \\

**Eksempel (sluttprøven)** Tank d = 2 m, h = 4 m: \\V=\frac{\pi\cdot2^2}{4}\cdot4=12{,}57\\ \text{m}^3\\.

### 17. Tetthet, masse og blanding

\\ \rho=\frac{m}{V}\qquad m=\rho V\qquad \rho\_{blanding}=\frac{m_1+m_2}{V_1+V_2} \\

Når væske varmes opp er **massen den samme**, men volumet øker: \\V_2=V_1\cdot\frac{\rho_1}{\rho_2}\\.

**Eksempel** 12,57 m³ med ρ = 1125 varmes til ρ = 1090: \\V_2=12{,}57\cdot\frac{1125}{1090}=12{,}97\\ \text{m}^3\\.

### 18. Radar / ultralyd (gangtid)

\\ a=\frac{v\cdot t}{2}\qquad h=H-a \\

v = 3·10⁸ m/s for radar · ca. 343 m/s for lyd i luft ved 20 °C · t = tur–retur-tid

### 19. Last i 4–20 mA-sløyfen (ekstra)

\\ R\_{maks}=\frac{U\_{forsyning}-U\_{min,transmitter}}{I\_{maks}} \\

**Eksempel** 24 V forsyning, transmitteren trenger minst 10,5 V, I = 20 mA: \\R\_{maks}=\frac{24-10{,}5}{0{,}020}=675\\ \Omega\\. Summen av ledninger, inngangskort og barrierer må være under dette.

## Kalkulatorer – sjekk svarene dine

Regn alltid først for hånd (det er det du gjør på prøven). Bruk kalkulatorene for å kontrollere svaret.

### 4–20 mA ⇄ målt verdi

Nedre grense (zero) Øvre grense (span) Signal null Signal maks

Målt verdi … eller signal (mA)

### Trykkenheter

Verdi EnhetbarPakPaMPambarpsiatatmmmHgmmVS

### Hydrostatisk trykk ⇄ nivå

Tetthet ρ (kg/m³) Nivå h (m) … eller Δp (kPa)

### Strømning i rør

Diameter d (mm) Hastighet v (m/s) Tetthet ρ (kg/m³) Viskositet μ (Pa·s) Tankvolum V (m³)

### Pt100 og temperatur

Temperatur (°C) … eller resistans (Ω) R₀ (Ω)

### Total målefeil (RSS)

Feil i % (skill med mellomrom)

## Øvingsoppgaver med løsning

Prøv selv først – åpne løsningen etterpå. Oppgavene følger stilen på sluttprøven.

### Teori

1\. Hva er forskjellen mellom kalibrering og justering?

**Kalibrering** er å *kontrollere* et instrument: Vi sammenligner det med et referanseinstrument som er ca. 10 ganger mer nøyaktig, på stigende og fallende verdi, og dokumenterer avviket i et kalibreringsbevis. Ingenting endres på instrumentet.

**Justering** er å *korrigere* instrumentet (stille zero og span) når avviket er utenfor toleransen, slik at det igjen måler riktig. Etterpå kalibreres det på nytt. (s. 204, 205, 219, 222)

2\. Hva menes med målenøyaktighet?

Hvor nær den målte verdien ligger den sanne verdien. Ingen måling er helt riktig, fordi alle instrumenter har avvik (toleranser, slitasje, hysterese, linearitet, temperatur m.m.). Nøyaktighet oppgis ofte i prosent av måleomfanget: avvik/måleomfang · 100 %. (s. 208–212, 224)

3\. Hva er hysterese?

At instrumentet viser forskjellig verdi for samme inngang avhengig av om inngangen **stiger** eller **faller**. Skyldes friksjon, slakk og elastisitet i mekaniske deler. Hysteresefeilen er den største forskjellen mellom stigende og fallende kurve. Derfor kalibreres det i begge retninger. (s. 211, 223)

4\. Hva menes med sporbarhet?

At et måleresultat kan knyttes til en nasjonal eller internasjonal standard gjennom en **ubrutt kjede av kalibreringer**, der hver har kjent usikkerhet. Referanseinstrumentet ditt er kalibrert mot et bedre instrument, som igjen er kalibrert mot et enda bedre, helt opp til f.eks. Justervesenet. (s. 204, 206)

5\. Hvorfor starter standardsignalet på 4 mA og ikke 0 mA?

«Levende null»: 0 % måling gir 4 mA. Hvis signalet faller til 0 mA, vet systemet at det er brudd på kabelen eller feil i instrumentet. I tillegg kan 2-leder-transmittere hente strømforsyningen sin fra de første 4 mA.

6\. Forklar forskjellen på termoelement og Pt100.

|             | Termoelement                                | Pt100                                                             |
|-------------|---------------------------------------------|-------------------------------------------------------------------|
| Prinsipp    | Spenning mellom to ulike metaller (Seebeck) | Resistansen i platina øker med temperaturen                       |
| Temperatur  | Høy (over 1000 °C)                          | Lavere (ca. −200 til 600 °C)                                      |
| Nøyaktighet | Lavere                                      | Høy og stabil                                                     |
| Kabel       | Kompensasjonskabel + kaldpunktkompensering  | Vanlig kobber, men 3- eller 4-leder for å fjerne ledningsmotstand |

7\. Hvorfor kan en magnetisk (induktiv) strømningsmåler ikke brukes på olje?

Den virker etter Faradays induksjonslov: en **elektrisk ledende** væske som beveger seg gjennom et magnetfelt induserer en spenning. Olje (og gass, destillert vann) leder ikke strøm, så det induseres ingen målbar spenning.

### Beregning

8\. Et instrument kan måle 0–50 bar og er stilt inn på 15–35 bar, 4–20 mA. Finn range, måleområde, måleomfang, span, zero og signalet ved 28 bar.

Range: 0 → 50 bar · Måleområde: 15 → 35 bar · Måleomfang: 20 bar · Span: 35 bar · Zero: 15 bar

\\ I=\frac{16}{20}(28-15)+4=14{,}4\\ \text{mA} \\

9\. En nivåtransmitter 0–6 m gir 9,6 mA. Hva er nivået?

\\ h=\frac{(9{,}6-4)\cdot6}{16}+0=2{,}1\\ \text{m} \\

10\. Regn om 3,5 bar til kPa, psi og mVS (meter vannsøyle).

3,5 bar = 350 kPa · 3,5 · 14,5 ≈ 50,8 psi · 350 000 / 9810 ≈ 35,7 mVS

11\. En åpen tank med væske ρ = 1150 kg/m³. Trykktransmitteren i bunnen viser 0,45 bar. Hvor høyt står væsken?

\\ h=\frac{p}{\rho g}=\frac{45\\000}{1150\cdot9{,}81}=3{,}99\\ \text{m} \\

12\. En Pt100 viser 146,2 Ω. Hva er temperaturen?

\\ t=\frac{146{,}2/100-1}{0{,}00385}=\frac{0{,}462}{0{,}00385}=120\\ °\text{C} \\

13\. Vann strømmer i et DN100-rør (d = 100 mm) med 1,5 m/s. Finn volumstrøm i m³/h og massestrøm.

\\ \dot q=\frac{\pi\cdot0{,}1^2}{4}\cdot1{,}5=0{,}01178\\ \text{m}^3/\text{s}=42{,}4\\ \text{m}^3/\text{h}\qquad \dot m=0{,}01178\cdot1000=11{,}8\\ \text{kg/s} \\

14\. En måleskive gir 250 mbar ved full strømning (60 m³/h). Hva er strømningen når Δp = 62,5 mbar?

\\ \dot q=60\cdot\sqrt{\frac{62{,}5}{250}}=60\cdot0{,}5=30\\ \text{m}^3/\text{h} \\

Kvart så stor Δp gir halv strømning.

### Sluttprøve 2 BAN 25 – oppgave 3 (fullt løst)

En tank skal varme opp væske (ρ = 1125 kg/m³ ved 20 °C). Tank: h = 4 m, d = 2 m. Innløp: d = 75 mm, v = 2,6 m/s. Utløp: d = 100 mm, v = 3,1 m/s.

a\) Tegn og forklar en målemetode for å fylle tanken.

**Forslag: hydrostatisk nivåmåling med trykktransmitter** (eller d/p-celle hvis tanken er lukket). Bruk de 6 punktene fra malen:

1.  **Navn:** Hydrostatisk nivåmåling.
2.  **Komponenter:** trykktransmitter med 4–20 mA, avstengningsventil, kabel til PLS. I tillegg en høynivåbryter (f.eks. vibrasjonsgaffel) som stopper fyllingen.
3.  **Plassering:** i bunnen av tanken, på siden (nullpunkt ved tilkoblingen). Høynivåbryter i toppen.
4.  **Virkemåte:** væsken over måleren gir trykket p = ρgh. Membranen i transmitteren bøyer seg og gir 4–20 mA.
5.  **Målemetode:** PLS regner h = p/(ρg) og stenger innløpsventilen ved ønsket nivå.
6.  **Fordeler/ulemper:** enkel, rimelig, sikker. Men tettheten endres når væsken varmes (1125 → 1090), så nivået blir feil hvis ρ ikke korrigeres. Alternativ: radar i toppen – påvirkes ikke av tetthet.

Tegn tanken med transmitteren (se tegningen under [Nivå](#niva)).

b\) Hvor lang tid tar det å fylle tanken?

\\ V=\frac{\pi\cdot2^2}{4}\cdot4=12{,}57\\ \text{m}^3 \qquad \dot q\_{inn}=\frac{\pi\cdot0{,}075^2}{4}\cdot2{,}6=11{,}49\cdot10^{-3}\\ \text{m}^3/\text{s} \\ \\ t=\frac{12{,}57}{11{,}49\cdot10^{-3}}=1094\\ \text{s}=18\\ \text{min}\\ 14\\ \text{s} \\

c\) Tegn og forklar en målemetode for temperaturen i tanken.

**Pt100 i beskyttelsesrør (lomme) med temperaturtransmitter (TT), 3-leder.** Montert i nedre del av tanken så føleren alltid er dekket av væske. Platinaresistansen øker med temperaturen (R = R₀(1+αt)); TT gjør om til 4–20 mA. Fordeler: nøyaktig og stabil i dette området (20–125 °C). Lommen gjør at føleren kan byttes uten å tømme tanken, men gir litt tregere måling. 3-leder fjerner feilen fra ledningsmotstanden.

d\) Væsken varmes til 125 °C og ρ blir 1090 kg/m³. Hvor stort volum opptar væsken nå?

\\ V_2=V_1\cdot\frac{\rho_1}{\rho_2}=12{,}57\cdot\frac{1125}{1090}=12{,}97\\ \text{m}^3 \\

e\) Det blandes inn 1,5 m³ av et stoff med ρ = 2500 kg/m³. Hva blir tettheten i blandingen?

\\ m_2=12{,}97\cdot1090=14\\137\\ \text{kg}\qquad m_3=1{,}5\cdot2500=3750\\ \text{kg} \\ \\ \rho=\frac{14\\137+3750}{12{,}97+1{,}5}=\frac{17\\887}{14{,}47}=1236\\ \text{kg/m}^3 \\
