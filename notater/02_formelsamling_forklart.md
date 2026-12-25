# Formelsamling i måleteknikk – forklart

Lærerens formelark (23.11.26) gått gjennom formel for formel: hva den betyr, hva hver bokstav er, formelen snudd, og regneeksempler. Teal-bokser = snudde formler. Blå bokser = eksempler.

### Tips før du regner

**1. Skriv opp det du vet** med enhet. **2. Gjør om til SI-enheter** før du setter inn: mm → m, bar → Pa, m³/h → m³/s. **3. Snu formelen først**, sett inn tall til slutt. **4. Sjekk svaret:** er størrelsen fornuftig?

| Omregning |                             |
|-----------|-----------------------------|
| 1 bar     | = 100 000 Pa = 100 kPa      |
| 1 mm      | = 0,001 m (75 mm = 0,075 m) |
| 1 m³/s    | = 3600 m³/h · 1 m³ = 1000 l |
| g         | = 9,81 m/s²                 |

### D/p-celle (differansetrykkcelle)

**Måler forskjellen mellom to trykk:** Δp = p₁ − p₂. Trykket på høytrykkssiden (HP, +) og lavtrykkssiden (LP, −) virker mot hver sin side av en målemembran. Membranen beveger seg med Δp, og bevegelsen måles som endring i kapasitans (C = ε·A/l) eller resistans → 4–20 mA.

**Oppbygning:** To kamre fylt med silikonolje, isolasjonsmembraner mot prosessen, målemembran i midten.

|               |                                                                |
|---------------|----------------------------------------------------------------|
| Trykk         | LP åpen mot atmosfæren → måler overtrykk                       |
| Nivå          | HP i bunnen, LP i toppen (lukket tank): h = (p_(h) − p_(l))/ρg |
| Strømning     | HP før og LP etter måleskive/venturi: q̇ = k·√Δp                |
| Filter/ventil | Trykkfall over filter (tett?) eller ventil (flashing)          |

**3-ventils manifold:** HP-ventil, LP-ventil og utjevningsventil (bypass). **Idriftsetting:** 1) utjevning åpen, 2) åpne HP, 3) steng utjevning, 4) åpne LP. **Ut av drift:** steng LP → åpne utjevning → steng HP. Da får cellen aldri fullt trykk på bare én side (overbelastning). Utjevning åpen = Δp 0 → brukes til å sjekke nullpunktet.

**+** Allsidig, nøyaktig, standard i industrien. **−** Impulsrør kan tettes, fryse eller få kondens/luft; static pressure effect gir liten nullpunktfeil.

### Forrigling

**Forrigling** (eng. interlock) er en betingelse i styringen som **hindrer** eller **stopper** en handling når det ikke er trygt. Signalet fra en måler eller bryter brukes til å sperre et utstyr, uavhengig av hva operatøren gjør.

|               |                                                                                         |
|---------------|-----------------------------------------------------------------------------------------|
| Eksempel      | Forrigling                                                                              |
| Pumpe         | Kan ikke starte (eller stopper) ved lavt nivå i tanken – tørrkjøringsvern (LSL)         |
| Innløpsventil | Stenges ved høyt nivå – overfyllingsvern (LSH)                                          |
| Elektrokjele  | Varmen kan ikke slås på uten vann (flottørbryter) eller ved for høyt trykk (pressostat) |
| Varmepumpe    | Kompressor stopper ved for høyt/lavt trykk (HP-/LP-pressostat)                          |

**Feilsikker:** Bruk NC-kontakt / brudd gir stopp, slik at kabelbrudd eller feil gir trygg tilstand. **2 av 3 (2oo3):** tre givere, minst to må gi signal før stopp → sikkert, og færre falske stopp. Forriglinger tilbakestilles normalt manuelt (kvittering) når årsaken er borte.

## 1. Grunnleggende formler (gjelder alle temaer)

### 1.1 Utgangssignal fra måleomformer

Utgangssignal = SignalomfangMåleomfang·(Målt verdi − Målenullpunkt) + Signalnullpunkt

= Høyeste signalverdi − laveste signalverdiSpan − Zero·(målt verdi − Zero) + laveste signalverdi

|                      |                                                                |
|----------------------|----------------------------------------------------------------|
| Utgangssignal        | Signalet ut fra måleomformeren nå (mA, V eller bar)            |
| Signalomfang         | Høyeste − laveste signal. 4–20 mA → 16 mA. 0,2–1 bar → 0,8 bar |
| Måleomfang           | Span − Zero = hvor stort område som måles (35 − 15 = 20 bar)   |
| Målt verdi           | Prosessverdien akkurat nå (trykk, nivå, temperatur …)          |
| Målenullpunkt (Zero) | Nedre målegrense – gir laveste signal (4 mA)                   |
| Signalnullpunkt      | Laveste signalverdi (4 mA)                                     |

Grafen er en rett linje: *y = a·x + b*. Brøken er stigningstallet, signalnullpunktet er startverdien.

**Eksempel 1:** Trykkmåler 15–35 bar, 4–20 mA. Trykket er 28 bar. Hva er signalet?

I = 16 mA / 20 bar · (28 − 15) bar + 4 mA = 0,8 · 13 + 4 = **14,4 mA**

**Eksempel 2:** Nivåmåler 0–6 m, 4–20 mA. Nivået er 1,5 m. I = 16/6 · (1,5 − 0) + 4 = **8 mA**

**Eksempel 3 (temperatur, negativt nullpunkt):** −20 til 80 °C, 4–20 mA. Temperaturen er 30 °C. I = 16/100 · (30 − (−20)) + 4 = 0,16 · 50 + 4 = **12 mA** (minus minus blir pluss!)

**Snudd – finn målt verdi:**

Målt verdi = (Utgangssignal − Signalnullpunkt) · MåleomfangSignalomfang + Målenullpunkt

**Finn prosent av måleområdet:** % = (I − 4)/16 · 100

### 1.2 Målt verdi (lærerens versjon)

Målt verdi = − (− utgangssignal + signalnullpunkt) · måleomfangsignalomfang + målenullpunkt

Dette er formel 1.1 snudd. De to minustegnene opphever hverandre, så den er **akkurat den samme** som den enklere: målt verdi = (I − 4)·måleomfang/16 + nullpunkt. Bruk den du synes er lettest.

**Eksempel:** Måler 15–35 bar viser 12 mA. Målt = (12 − 4) · 20 / 16 + 15 = 10 + 15 = **25 bar**  
Temperaturmåler −20 til 80 °C viser 6 mA: (6 − 4) · 100/16 + (−20) = 12,5 − 20 = **−7,5 °C**

**Andre snudde former (hvis noe annet mangler):**

Målenullpunkt = Målt − (I − 4)·Måleomfang16    Måleomfang = 16·(Målt − Zero)I − 4

Eks.: Nullpunkt 0, målt 3 m gir 12 mA → måleomfang = 16·3/8 = 6 m.

### 1.3 Forsterkning

Forsterkning = måleomfang for utgangssignaletmåleomfang for inngangssignalet = SignalomfangMåleomfang

Forteller hvor mye utgangen endres når inngangen endres **én enhet**. Det er stigningstallet på linjen. Enheten blir f.eks. mA/bar eller mA/°C.

**Eksempel:** 15–35 bar, 4–20 mA: 16 mA/20 bar = **0,8 mA/bar**. Øker trykket 5 bar, øker signalet 5 · 0,8 = 4 mA.  
Temperatur 0–400 °C, 4–20 mA: 16/400 = **0,04 mA/°C**.

**Snudd:** Endring ut = Forsterkning · endring inn · Endring inn = Endring ut / Forsterkning  
Eks.: Signalet stiger 2 mA på måler med 0,8 mA/bar → trykket steg 2/0,8 = 2,5 bar.

### 1.4 Nøyaktighet

Nøyaktighet = avvikmåleomfang · 100 %

|            |                                                                            |
|------------|----------------------------------------------------------------------------|
| avvik      | Forskjellen mellom det instrumentet viser og riktig verdi (fra referansen) |
| måleomfang | Span − Zero, i samme enhet som avviket. Regner du i mA: bruk 16 mA         |

**Eksempel 1:** Måleomfang 20 bar, instrumentet viser 0,05 bar feil: 0,05/20 · 100 = **0,25 %**  
**Eksempel 2 (kalibrering i mA):** Ved 0 % skal den vise 4,000 mA, men viser 3,950 mA: (3,950 − 4,000)/16 · 100 = **−0,31 %**

**Snudd – største tillatte avvik:** avvik = nøyaktighet(%) · måleomfang / 100  
Eks.: ±0,5 % på en 0–10 m nivåmåler → ±0,5 · 10/100 = **±0,05 m = ±5 cm**.

## 2. Trykk og nivå

### 2.1 Trykk = kraft per areal

P = FA

|     |                             |
|-----|-----------------------------|
| P   | Trykk i pascal, Pa (= N/m²) |
| F   | Kraft i newton, N           |
| A   | Areal i m²                  |

**Snudd:** F = P · A    A = F / P

**Eksempel 1:** 10 bar virker på et stempel med d = 50 mm. Kraften?

A = π · 0,05²/4 = 1,963·10⁻³ m²    F = 1 000 000 Pa · 1,963·10⁻³ m² = **1963 N** (ca. 200 kg)

**Eksempel 2:** 500 N på 25 cm² = 0,0025 m²: P = 500/0,0025 = 200 000 Pa = **2 bar**

### 2.2 Hydrostatisk trykk og nivå

P = ρ · g · h     h = Pρ · g

|         |                                               |
|---------|-----------------------------------------------|
| P       | Trykket fra væsken i Pa (overtrykk)           |
| ρ (rho) | Tetthet i kg/m³ (vann 1000, sjøvann ca. 1025) |
| g       | Tyngdeakselerasjon 9,81 m/s²                  |
| h       | Væskehøyde over målepunktet i m               |

**Snudd:** h = P/(ρg)    ρ = P/(g·h)  
Lukket tank med d/p-celle: h = (P_(h) − P_(l))/(ρg) — trekk fra trykket på LP-siden først.

**Eksempel 1:** Sjøvann ρ = 1025, h = 2,5 m: P = 1025 · 9,81 · 2,5 = 25 140 Pa = **25,1 kPa** = 0,25 bar  
**Eksempel 2:** Transmitter viser 0,45 bar, ρ = 1150: h = 45 000/(1150 · 9,81) = **3,99 m**  
**Eksempel 3:** 2,5 m væske gir 25 140 Pa. Tettheten? ρ = 25 140/(9,81 · 2,5) = **1025 kg/m³**  
**Eksempel 4 (lukket tank):** P_(h) = 2,48 bar, P_(l) = 2 bar, ρ = 1040: h = 48 000/(1040 · 9,81) = **4,70 m**

**Husk:** trykket må være i **Pa**. 0,45 bar = 45 000 Pa. Tommelfingerregel: 10 m vann ≈ 1 bar.

## 3. Temperatur

### 3.1 Resistans i en leder

R = ρ · lA

|         |                                                          |
|---------|----------------------------------------------------------|
| R       | Resistans i ohm, Ω                                       |
| ρ (rho) | **Resistivitet** (ikke tetthet!). Kobber: 0,0175 Ω·mm²/m |
| l       | Lederens lengde i m                                      |
| A       | Tverrsnitt i mm² (når ρ er i Ω·mm²/m)                    |

Brukes til å forstå **strekklapper** (lengre og tynnere leder → større R) og **ledningsmotstand** i Pt100-kretser.

**Snudd:** l = R·A/ρ    A = ρ·l/R    ρ = R·A/l

**Eksempel:** Pt100 med 2-lederkobling, 50 m kobberkabel 1,5 mm². Én leder: R = 0,0175 · 50/1,5 = 0,58 Ω. To ledere = **1,17 Ω** ekstra. Pt100 endrer seg 0,391 Ω/°C, så feilen blir 1,17/0,391 ≈ **3 °C**. Derfor bruker vi 3- eller 4-lederkobling!

### 3.2 Pt100 – resistans og temperatur

R_(t) = R₀(1 + α·t + β·t²)

|       |                                                             |
|-------|-------------------------------------------------------------|
| R_(t) | Resistans ved temperaturen t                                |
| R₀    | Resistans ved 0 °C: **100 Ω** for Pt100 (1000 Ω for Pt1000) |
| t     | Temperatur i °C                                             |
| α     | 3,91·10⁻³ per °C (= 0,00391)                                |
| β     | −577,5·10⁻⁹ = −5,775·10⁻⁷ per °C²                           |

**Om enhetene på arket:** «α = 3,91 mΩ/°C» betyr 3,91 milli-ohm per ohm per grad, altså 0,00391 /°C. «β = −577,5 nΩ/°C» betyr −577,5·10⁻⁹ /°C². Sett inn som **0,00391** og **−0,0000005775**. β-leddet er en liten korreksjon fordi kurven bøyer litt; det er alltid negativt.

**Eksempel 1:** Hva er R ved 100 °C?

R = 100 · (1 + 0,00391 · 100 + (−5,775·10⁻⁷) · 100²) = 100 · (1 + 0,391 − 0,005775) = **138,5 Ω**

**Eksempel 2:** Ved 50 °C: R = 100 · (1 + 0,1955 − 0,00144) = **119,4 Ω**

**Snudd – finn temperatur fra resistans (enkel, uten β):**

t ≈ R_(t)/R₀ − 1α

Eks.: R = 119,4 Ω → t ≈ (1,194 − 1)/0,00391 = **49,6 °C** (riktig: 50 °C – β-leddet gir den lille forskjellen).  
**Nøyaktig (andregradslikning):** t = (−α + √(α² − 4β(1 − R_(t)/R₀))) / (2β) gir 50,0 °C. Den enkle er som regel godt nok.

## 4. Strømning

### 4.1 Kontinuitetslikningen

A₁ · v₁ = A₂ · v₂    →    d₁² · v₁ = d₂² · v₂

Det som strømmer inn i et rør, må strømme ut. Blir røret **smalere**, må væsken gå **fortere**. Fordi A = πd²/4, kan π/4 strykes – derfor kan du bruke diameter i andre.

**Snudd:** v₂ = v₁ · (d₁/d₂)²    d₂ = d₁ · √(v₁/v₂)

**Eksempel 1:** d₁ = 100 mm, v₁ = 2 m/s, d₂ = 50 mm: v₂ = 2 · (100/50)² = 2 · 4 = **8 m/s** (halv diameter = fire ganger fart)  
**Eksempel 2:** Hvilken diameter gir 3 m/s hvis d₁ = 80 mm og v₁ = 1,2 m/s? d₂ = 80 · √(1,2/3) = **50,6 mm**

### 4.2 Bernoullis likning

P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂²

|        |                                                      |
|--------|------------------------------------------------------|
| P      | Statisk trykk i Pa (det et manometer på røret viser) |
| ½·ρ·v² | Dynamisk trykk – energien i bevegelsen               |
| 1 og 2 | To steder i samme rør, f.eks. før og i innsnevringen |

Summen av statisk og dynamisk trykk er den samme hele veien (uten tap). Når farten øker, **faller** det statiske trykket. Dette bruker måleskive, venturi og pitotrør: d/p-cellen måler trykkfallet.

**Snudd:**

v₂ = √( (P₁ + (ρ/2)·v₁² − P₂) · 2 / ρ )

P₂ = P₁ + ½ρ(v₁² − v₂²)    ΔP = P₁ − P₂ = ½ρ(v₂² − v₁²)

**Eksempel 1 (finn v₂):** Vann, P₁ = 200 kPa, v₁ = 2 m/s, P₂ = 170 kPa.

v₂ = √((200 000 + 500·2² − 170 000)·2/1000) = √(32 000·2/1000) = √64 = **8 m/s**

**Eksempel 2 (finn trykkfallet):** Fra 2 til 8 m/s i vann: ΔP = ½·1000·(64 − 4) = 30 000 Pa = **0,3 bar**

**Tips:** Regn først ut v₂ med kontinuitetslikningen (4.1), og bruk så Bernoulli for trykket. Husk ½·ρ = 500 for vann.

### 4.3 Volumstrøm

q̇ = A · v

|     |                                                               |
|-----|---------------------------------------------------------------|
| q̇   | Volumstrøm i m³/s – hvor mange kubikk som passerer per sekund |
| A   | Rørets innvendige tverrsnitt i m² (= π·d²/4)                  |
| v   | Middelhastighet i m/s                                         |

**Snudd:** v = q̇/A    A = q̇/v    d = √(4·q̇ / (π·v))    t = V/q̇

**Eksempel 1 (sluttprøven):** d = 75 mm, v = 2,6 m/s: q̇ = π·0,075²/4 · 2,6 = **11,49·10⁻³ m³/s** = 41,4 m³/h  
**Eksempel 2 (fylletid):** Tank på 12,57 m³: t = 12,57/0,01149 = 1094 s = **18 min 14 s**  
**Eksempel 3 (finn hastighet):** 40 m³/h i DN80 (d = 80 mm): q̇ = 40/3600 = 0,0111 m³/s, A = 5,03·10⁻³ m², v = **2,21 m/s**  
**Eksempel 4 (velg rør):** 40 m³/h og maks 2 m/s: d = √(4·0,0111/(π·2)) = 0,084 m = **84 mm**

### 4.4 Massestrøm

ṁ = q̇ · ρ

|     |                                                             |
|-----|-------------------------------------------------------------|
| ṁ   | Massestrøm i kg/s – hvor mange kilo som passerer per sekund |
| q̇   | Volumstrøm i m³/s                                           |
| ρ   | Tetthet i kg/m³                                             |

Massestrøm endres ikke med temperatur og trykk, men det gjør volumstrømmen (for gass særlig). Coriolismåleren måler ṁ direkte.

**Snudd:** q̇ = ṁ/ρ    ρ = ṁ/q̇

**Eksempel 1:** q̇ = 11,49·10⁻³ m³/s, ρ = 1125: ṁ = 0,01149 · 1125 = **12,9 kg/s**  
**Eksempel 2:** En coriolis viser 5 kg/s olje med ρ = 850: q̇ = 5/850 = 5,88·10⁻³ m³/s = **21,2 m³/h**

## 5. Geometri

### 5.1 Areal, volum og omkrets

A = π·r² = π·d²4    V = A·h    O = 2πr = π·d

|      |                                  |
|------|----------------------------------|
| A    | Areal av sirkel (rør, tank) i m² |
| r, d | Radius og diameter (d = 2r) i m  |
| V    | Volum av sylinder i m³           |
| h    | Høyde i m                        |
| O    | Omkrets i m                      |

**Snudd:** d = √(4A/π)    r = √(A/π)    h = V/A    d = O/π

**Eksempel 1 (sluttprøven):** Tank d = 2 m, h = 4 m: A = π·2²/4 = 3,14 m², V = 3,14 · 4 = **12,57 m³**  
**Eksempel 2:** Hvor høyt står 9 m³ i samme tank? h = 9/3,14 = **2,86 m**  
**Eksempel 3:** Rør d = 75 mm: A = π·0,075²/4 = **4,42·10⁻³ m²** (husk mm → m først!)

### Ekstra: tetthet og blanding (sluttprøven brukte dette)

ρ = m/V    m = ρ·V    ρ_(blanding) = (m₁ + m₂)/(V₁ + V₂)

Varmes væske opp, er **massen den samme**, men volumet øker: V₂ = V₁ · ρ₁/ρ₂.

**Eksempel:** 12,57 m³ med ρ = 1125 varmes til ρ = 1090: V₂ = 12,57 · 1125/1090 = **12,97 m³**. Blandes med 1,5 m³ (ρ = 2500): ρ = (14 137 + 3750)/(12,97 + 1,5) = **1236 kg/m³**

**Står ikke lenger på det nye arket** (men stod på arket fra 27.11.25): Reynolds tall Re = ρvD/μ, kvadratisk måling q̇ = k√(Δp/ρ), gasshastighet v = √(2(p_(t) − p_(s))/ρ) og kapasitans C = ε·A/l. Kan være lurt å kunne dem likevel.
