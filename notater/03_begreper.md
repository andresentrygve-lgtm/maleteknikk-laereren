# Måleteknikk – begreper til prøven Range/Span/Zero etter lærerens bruk · svar utfyllende på prøven

## Formelen for utgangssignal – hvert ledd

Utgang = SignalomfangMåleomfang · (Målt − Målenullpkt.) + Signalnullpkt.

|                         |                                                                   |
|-------------------------|-------------------------------------------------------------------|
| Utgangssignal           | Signalet ut fra måleomformeren, f.eks. mA.                        |
| Signalomfang            | Størrelsen på utgangssignalet: 20 − 4 = 16 mA.                    |
| Måleomfang              | Størrelsen på måleområdet: øvre − nedre målegrense (Span − Zero). |
| Signalomfang/Måleomfang | Forsterkningen (stigningstallet): mA per måleenhet.               |
| Målt verdi              | Prosessverdien som måles nå (trykk, nivå, temp.).                 |
| Målenullpunkt           | Nedre målegrense (Zero), gir 4 mA.                                |
| Målt verdi − nullpunkt  | Hvor langt over nullpunktet målingen er.                          |
| Signalnullpunkt         | Utgangen ved nullpunktet: 4 mA («levende null»).                  |

**Eks.:** 15–35 bar, 28 bar: 16/20 · (28 − 15) + 4 = **14,4 mA**

## Range, Span og Zero

**Range:** Største måleomfang instrumentet *kan* stilles inn på (0–50 bar). Står på typeskiltet.

**Span:** Øvre målegrense – verdien som gir **20 mA** (35 bar).

**Zero:** Nedre målegrense / kalibrert nullpunkt – verdien som gir **4 mA** (15 bar).

**Måleområde:** Fra–til (15–35 bar). **Måleomfang:** Span − Zero = 20 bar.

Obs: i mange engelske datablad betyr «span» måleomfanget (20 bar).

## Oppløsning (oppløsningsevne)

**Oppløsning** er den **minste endringen** i måleverdien som instrumentet kan registrere eller vise.

Tommestokk: 1 mm. Digitalt display med én desimal: 0,1. A/D-omformer på 12 bit deler måleomfanget i 4096 trinn.

**Viktig:** Høy oppløsning ≠ høy nøyaktighet. Et instrument kan vise mange desimaler og likevel vise feil.

**Eks.:** 0–10 bar, 12 bit: 10/4096 ≈ 0,0024 bar per trinn.

## Absolutt-, over-, under- og differansetrykk

**Absolutt (bara):** Målt fra absolutt vakuum (0 Pa). Brukes der atmosfæretrykket ikke må påvirke.

**Overtrykk (baro/barg):** Trykk **over** atmosfæretrykket. Det vanlige manometre viser. p_(abs) = p_(over) + p_(atm).

**Undertrykk:** Trykk **under** atmosfæretrykket (delvis vakuum), f.eks. sug i pumpe.

**Differansetrykk:** Forskjellen mellom to trykk, Δp = p₁ − p₂. Måles med d/p-celle (nivå, strømning, filter).

**Eks.:** 3 baro = 3 + 1,013 ≈ 4,0 bara.

## Reynolds tall

Et dimensjonsløst tall som forteller om strømningen i et rør er **laminær** (lagvis, rolig) eller **turbulent** (virvler).

Re = ρ · v · Dμ

ρ = tetthet (kg/m³), v = hastighet (m/s), D = rørdiameter (m), μ = dynamisk viskositet (Pa·s).

**Re \< 2000:** laminær · **2000–4000:** overgang · **Re \> 4000:** turbulent.

Viktig fordi mange strømningsmålere (måleskive, vortex, turbin) krever turbulent strømning.

**Eks.:** Vann, v = 2 m/s, D = 0,1 m: 1000·2·0,1/0,001 = 200 000 → turbulent.

## HART-protokoll

**H**ighway **A**ddressable **R**emote **T**ransducer. Utviklet av Rosemount på midten av 80-tallet.

**Virkemåte:** Et digitalt signal legges **oppå** det analoge 4–20 mA-signalet med signalmodulering (FSK): 1200 Hz = 1 og 2200 Hz = 0. Middelverdien er null, så det analoge signalet påvirkes ikke.

**Bruk:** Lese og stille instrumentet (range, enhet, demping), diagnose og ekstra måleverdier via HART-kommunikator eller styresystem – på samme to ledere.

## Dødtid

**Dødtid** er tiden fra en endring skjer i prosessen til målingen (eller prosessen) **begynner** å reagere. I dødtiden skjer det ingenting på målingen.

**Årsaker:** Transport (væsken må flyttes fra der endringen skjer til føleren), lang avstand i rør, beskyttelsesrør, prøvetaking.

**Forskjell:** Termisk treghet / tidskonstant er hvor *fort* målingen stiger etter at den har begynt (63 % = τ).

Dødtid gjør regulering vanskelig – plasser føleren nær stedet endringen skjer.

## Hysterese

**Hysterese** er at instrumentet viser **forskjellig verdi for samme inngang**, avhengig av om inngangen **stiger** eller **faller**.

**Årsak:** Friksjon, slakk og elastisitet i mekaniske deler (membran, belg, ledd).

**Hysteresefeilen** er den største forskjellen mellom stigende og fallende kurve, oppgitt i % av måleomfanget.

Derfor kalibreres instrumenter på både stigende og fallende verdi (0–25–50–75–100 % og tilbake).

## Sporbarhet

**Sporbarhet** betyr at et måleresultat kan knyttes til en nasjonal eller internasjonal standard gjennom en **ubrutt kjede av kalibreringer**, der hvert ledd har kjent usikkerhet.

Ditt instrument kalibreres mot et referanseinstrument som er ca. **10 ganger mer nøyaktig**. Det er igjen kalibrert mot noe enda bedre – helt opp til Justervesenet.

Dokumenteres med **kalibreringsbevis** (sertifikat). Uten sporbarhet vet vi ikke om referansen selv måler riktig.
