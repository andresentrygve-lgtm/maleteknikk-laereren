# Temperatur, kalibrering og nøyaktighet V = virkemåte · M = slik måles det · K = komponenter · + fordeler · − ulemper

## 1. Temperaturskalaer

**Formel:** T(K) = t(°C) + 273 (nøyaktig 273,15). t(°C) = T(K) − 273.

**Absolutt nullpunkt:** 0 K = −273 °C. Laveste mulige temperatur, ingen bevegelsesenergi.

**Viktig:** En endring på 1 °C = 1 K.

**Fahrenheit:** °F = 1,8·°C + 32 (brukes ikke hos oss).

Eks.: 125 °C = 398 K · 250 K = −23 °C

## 2. Termoelement

**V:** To ulike metaller sveiset sammen gir en spenning når varmt (T₁) og kaldt punkt (T₂) har ulik temperatur (Seebeck). T₁ = T₂ → U = 0 V.

**M:** Få µV/°C (type K ≈ 41 µV/°C). Måleomformeren måler T₂ og kompenserer (kaldpunktkompensering) → 4–20 mA.

**K:** Termoelement i beskyttelsesrør, **kompensasjonskabel** (samme materiale, riktig polaritet, fargekode), TT.

**Typer:** K (NiCr–NiAl), J (Fe–CuNi), T (Cu–CuNi). S for svært høy temp.

\+ Tåler høy temp. (over 1000 °C), robust, rask, billig.

− Mindre nøyaktig, liten spenning (støy), krever kompensasjonskabel.

## 3. Pt100 (resistanstermometer)

**V:** Platina får høyere resistans når temperaturen øker. **100 Ω ved 0 °C** (Pt1000: 1000 Ω).

**Formel:** R_(t) = R₀(1 + αt + βt²), α = 0,00391, β = −5,775·10⁻⁷. Enkel: R ≈ R₀(1 + αt).

**Snudd:** t ≈ (R/R₀ − 1)/α. Eks.: 100 °C → 138,5 Ω; 119,4 Ω → 50 °C.

**K:** Pt100-element i beskyttelsesrør, 3- eller 4-leder kabel, temperaturtransmitter (TT) → 4–20 mA.

\+ Nøyaktig, stabil, nesten lineær, vanlig kobberkabel.

− Lavere maks temp. (ca. 600 °C), tregere, ledningsmotstand må kompenseres.

## 4. 2-, 3- og 4-lederkobling

**Problem:** Ledningene har egen resistans R_(L) (R = ρl/A) som måles sammen med Pt100 og gir for høy temperatur.

**2-leder:** Måler R_(Pt) + 2R_(L). Eks.: 2 × 0,58 Ω = 1,17 Ω → ca. 3 °C feil! Bare korte kabler.

**3-leder:** Tredje leder måler ledningsmotstanden, som trekkes fra. Vanligst i industrien.

**4-leder:** Strøm sendes i to ledere, spenning måles i de to andre → ledningsmotstanden påvirker ikke. Mest nøyaktig.

**Huskeregel:** Flere ledere = mer nøyaktig.

## 5. Beskyttelsesrør, treghet, dødtid

**Beskyttelsesrør (lomme):** Beskytter føleren mot trykk, strømning og korrosjon, og gjør at den kan byttes uten å stoppe prosessen.

**Ulempe:** Lommen gir **tregere måling**.

**Termisk treghet:** Føleren bruker tid på å nå ny temperatur. Tidskonstanten τ = tid til 63 % av endringen.

**Dødtid:** Tid fra endringen skjer til målingen *begynner* å reagere (transport, avstand).

**Plassering:** Der temperaturen er representativ, dekket av mediet, god strømning rundt.

## 6. Bimetall, væsketermometer, termostat

**Bimetall:** To metaller med ulik lengdeutvidelse valset sammen. Ved oppvarming utvider det ene seg mer → bøyer seg. Driver en viser eller en kontakt.

**Væskefylt termometer:** Væske utvider seg i rør/kapillar, lokal avlesning.

**Termostat:** Temperaturbryter: av/på ved settpunkt, med hysterese (dødbånd) så den ikke klaprer. Brukes til varme og vern.

\+ Enkle, billige, trenger ofte ikke strøm.

− Lokale/av-på, lite nøyaktige, ikke 4–20 mA.

## 7. IR – infrarød måling

**V:** Alle ting sender ut varmestråling (infrarødt lys). Jo varmere, desto mer stråling. Instrumentet måler strålingen.

**Emissivitet:** Må stilles riktig for overflaten (blank metall stråler lite → feil måling).

**Bruk:** Motorlager, el-anlegg/tavler, kondenspotter, bevegelige deler.

\+ Berøringsfri, rask, måler på avstand og på bevegelige ting.

− Måler bare overflaten, påvirkes av emissivitet, damp og støv.

## 8. Kalibrering og justering

**Kalibrere = kontrollere:** Sammenligne instrumentet med en referanse som er ca. **10 ganger mer nøyaktig**, på stigende og fallende verdi (0, 25, 50, 75, 100 %). Avviket dokumenteres i kalibreringsbevis. Ingenting endres.

**Justere = korrigere:** Hvis avviket er utenfor toleransen, stilles zero og span inn så instrumentet måler riktig. Deretter kalibreres det på nytt.

**Avvik i %:** (målt − ideell)/16 mA · 100. Eks.: 3,95 i stedet for 4,00 mA → −0,31 %.

**Sporbarhet:** Ubrutt kjede av kalibreringer opp til nasjonal standard.

## 9. Målenøyaktighet og total feil

**Målenøyaktighet:** Hvor nær målt verdi er den sanne verdien. Ingen måling er helt riktig (toleranse, slitasje, hysterese, linearitet, temperatur).

**Formel:** Nøyaktighet = avvik/måleomfang · 100 %. Eks.: 0,05 bar/20 bar = 0,25 %.

**Total feil (RSS):** e_(tot) = √(e₁² + e₂² + e₃²). Eks.: 0,1 / 0,2 / 0,05 % → ±0,23 %.

**Andre begreper:** Oppløsning (minste skritt), repeterbarhet (likt hver gang), linearitet (rett linje), dynamisk nøyaktighet (hvor fort den følger).
