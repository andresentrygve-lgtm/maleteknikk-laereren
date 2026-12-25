# Nivåmåling – notater om målemetoder

Hver metode er beskrevet etter de seks punktene læreren krever. Kontinuerlige metoder gir et 4–20 mA-signal hele tiden. Grenseverdimetoder gir bare av/på ved høyt eller lavt nivå.

1. Navnet på metoden
2. Grunnleggende virkemåte for instrumentet
3. Hvordan målemetoden fungerer
4. Hvilke instrumenter og komponenter som inngår
5. Hvor instrumentet er plassert
6. Fordeler og ulemper med metoden

## Hydrostatisk nivåmåling

**Navnet på metoden:** Hydrostatisk nivåmåling, med trykktransmitter (åpen tank) eller d/p-celle (lukket tank).

*Diagram: Trykket i bunnen øker med nivået: p = ρgh (hydrostatisk nivåmåling · åpen tank med PT, lukket tank med d/p-celle)*

Åpen tank · atmosfæretrykk · væske, tetthet ρ\
PT · 4–20 mA\
h\
p = ρgh → h = p / ρg\
Lukket tank · gasstrykk over væsken\
d/p · HP · LP\
h\
h = (pₕ − pₗ) / ρg

Åpen tank: transmitteren i bunnen måler trykket fra væsken. Lukket tank: d/p-cellen trekker fra gasstrykket ved å ha LP-siden i toppen.

**Grunnleggende virkemåte for instrumentet:** Væsken over målepunktet trykker på en membran i transmitteren. Membranen bøyer seg litt, og bevegelsen måles som endring i kapasitans eller resistans (strekklapp). Måleomformeren gjør dette om til 4–20 mA.

**Hvordan målemetoden fungerer:** Trykket i bunnen øker med væskehøyden. Når tettheten ρ er kjent, regnes nivået ut fra trykket:

```latex
p = \rho g h \qquad h = \frac{p}{\rho g}
```

I en lukket tank virker gasstrykket over væsken også på måleren. D/p-cellen har derfor høytrykkssiden (HP) i bunnen og lavtrykkssiden (LP) i toppen, slik at gasstrykket trekkes fra:

```latex
h = \frac{p_h - p_l}{\rho g}
```

Eksempel: Sjøvann (ρ = 1025 kg/m³) og 2,5 m nivå gir p = 1025 × 9,81 × 2,5 = 25,14 kPa.

**Hvilke instrumenter og komponenter som inngår:** Trykktransmitter eller d/p-celle, avstengningsventil eller 3-ventils manifold, impulsrør (LP-ben) på lukket tank, kabel til PLS. Ved varme eller aggressive medier: remote seal (fjernmembran med kapillarrør). I brønner og pumpegroper: nedsenkbar transmitter med luftrør i kabelen som referanse til atmosfæren.

**Hvor instrumentet er plassert:** I bunnen av tanken, på siden. Nullpunktet for målingen er senteret på tilkoblingen. På lukket tank går LP-røret til toppen av tanken, over høyeste nivå.

**Fordeler:**

- Enkel, velprøvd og rimelig metode
- Nøyaktig når tettheten er konstant
- Fungerer i både åpne og lukkede (trykksatte) tanker
- Påvirkes ikke av skum, damp eller støv over væsken

**Ulemper:**

- Avhengig av tettheten: endres ρ (temperatur, blanding), blir nivået feil
- Instrumentet er i kontakt med mediet
- Kondens i et tørt LP-ben gir feil måling og må dreneres
- Slam eller avleiringer kan tette tilkoblingen

## Boblerør (indirekte hydrostatisk)

**Navnet på metoden:** Nivåmåling med boblerør, også kalt indirekte hydrostatisk nivåmåling.

*Diagram: Lufttrykket i røret = væsketrykket ved rørenden (ρgh) (boblerør · luft presses ut nederst, PT måler lufttrykket)*

tank\
bobler · boblerør\
regulator · konstant, liten luftmengde · PT · 4–20 mA · luft inn\
h · nullpunkt = rørenden\
h = p(luft) / ρg

Transmitteren sitter på luftledningen utenfor tanken og er aldri i kontakt med væsken.

**Grunnleggende virkemåte for instrumentet:** En trykktransmitter måler lufttrykket i et rør. Transmitteren er aldri i kontakt med væsken – den sitter på luftsiden.

**Hvordan målemetoden fungerer:** Et rør går ned til bunnen av tanken. Luft (eller nitrogen) blåses svakt gjennom røret, slik at det hele tiden kommer små bobler ut nederst. For å presse ut boblene må lufttrykket være like stort som væsketrykket ved rørenden. Lufttrykket i røret er derfor lik ρgh, og nivået regnes ut som ved hydrostatisk måling:

```latex
h = \frac{p_{luft}}{\rho g}
```

**Hvilke instrumenter og komponenter som inngår:** Boblerør, lufttilførsel (instrumentluft eller nitrogen), strømningsregulator (konstant, liten luftmengde), ofte et rotameter for å se luftstrømmen, trykktransmitter med 4–20 mA, kabel til PLS.

**Hvor instrumentet er plassert:** Boblerøret går fra toppen av tanken og ned til nær bunnen. Rørenden er nullpunktet for målingen. Trykktransmitteren og regulatoren sitter utenfor tanken, på luftledningen.

**Fordeler:**

- Instrumentet er ikke i kontakt med mediet
- Godt egnet for slam, aggressive, forurensede og korrosive væsker
- Enkel og billig, lett å vedlikeholde
- Kan brukes i dype tanker og kummer

**Ulemper:**

- Bruker luft hele tiden
- Avhengig av tettheten, som all hydrostatisk måling
- Røret kan gro igjen eller tettes
- Luften kan påvirke enkelte prosesser (oksidering, skum)
- Uegnet i lukkede tanker uten kompensering for trykket over væsken

## Ultralyd

**Navnet på metoden:** Nivåmåling med ultralyd (ekkoprinsippet, som et ekkolodd).

*Diagram: Sensoren måler tiden til ekkoet kommer tilbake (ultralyd · sensor i toppen, lyden reflekteres fra væskespeilet)*

væske\
LT · ultralydsensor i toppen\
hₛ\
avstand mellom · utløp og sensor\
h\
hₛ = v · t / 2 · h = avstand − hₛ · t = tur–retur-tid · v ≈ 343 m/s i luft\
utløp / bunn = nullpunkt

Sensoren måler avstanden hₛ ned til væsken. Nivået h er resten av avstanden ned til utløpet.

**Grunnleggende virkemåte for instrumentet:** Sensoren har et piezoelement som sender ut korte pulser med høyfrekvent lyd (ultralyd, over det mennesket hører). Det samme elementet tar imot ekkoet. Når pulsen sendes, starter en timer. Timeren stopper når ekkoet kommer tilbake.

**Hvordan målemetoden fungerer:** Lyden går ned, reflekteres fra væskespeilet og kommer tilbake. Tiden t er tur–retur, derfor deles den på 2. Avstanden fra sensoren til væskespeilet blir:

```latex
h_s = v \cdot \frac{t}{2}
```

Dette er avstanden ned til væsken, ikke fyllingshøyden. Fyllingshøyden finnes ved å trekke fra:

```latex
h = \text{avstand mellom utløp og sensor} - h_s = \text{avstand} - \left(v \cdot \frac{t}{2}\right)
```

Lydhastigheten v i luft er ca. 343 m/s ved 20 °C, men den endres med temperaturen. Sensoren har derfor en innebygd temperaturføler som korrigerer v. Eksempel: tank 5 m fra utløp til sensor, t = 17,5 ms gir h\_s = 343 × 0,0175 / 2 = 3,0 m, så h = 5 − 3,0 = 2,0 m.

**Hvilke instrumenter og komponenter som inngår:** Ultralydsensor (sender/mottaker) med innebygd måleomformer og temperaturkompensering, 4–20 mA ut, kabel til PLS. Det trengs ikke annet tilleggsutstyr.

**Hvor instrumentet er plassert:** I toppen av tanken, med signalet rettet rett ned mot bunnen. Sensoren plasseres unna tankveggen, stiger, innløp og omrører, slik at signalet ikke reflekteres fra tanksidene eller fra væskestrålen ved fylling.

**Fordeler:**

- Berøringsfri – ingen kontakt med mediet
- Enkel installasjon og lite vedlikehold, ingen bevegelige deler
- Rimelig
- Uavhengig av tettheten til væsken
- Fungerer også på faste stoffer og i åpne renner og kummer

**Ulemper:**

- Lyden trenger luft eller gass – virker ikke i vakuum
- Påvirkes av temperatur, damp, skum, støv og trykk over væsken
- Dødsone nærmest sensoren der den ikke kan måle
- Kan få falske ekko fra innvendige deler i tanken
- Uro og bølger på overflaten gir ustabil måling

Obs: Lærerens notat oppgir 1–15 MHz. Ultralyd for nivåmåling i industrien bruker vanligvis lavere frekvenser, i kHz-området. Bruk lærerens tall på prøven, men vit at det finnes ulike tall i datablad.

## Radar

**Navnet på metoden:** Nivåmåling med radar. Det finnes to typer: fri radar (signalet går gjennom luften) og guided radar (signalet følger en stav eller wire ned i tanken).

*Diagram: Radar måler tiden mikrobølgene bruker tur–retur (radar · fri radar med hornantenne og guided radar med stav)*

Fri radar (hornantenne)\
a\
H\
h\
a = c · t / 2, h = H − a\
Guided radar (stav/wire)\
refleksjon her · følger staven\
godt ved skum, turbulens og skilleflater

Begge sitter i toppen av tanken. Fri radar sender mikrobølger gjennom luften; guided radar sender pulsen langs en stav ned i mediet.

**Grunnleggende virkemåte for instrumentet:** Instrumentet sender ut mikrobølger (elektromagnetiske bølger) gjennom en antenne. Bølgene reflekteres fra overflaten der mediet har en annen dielektrisitet (ε) enn luften over. Instrumentet måler tiden til ekkoet kommer tilbake.

**Hvordan målemetoden fungerer:** Samme prinsipp som ultralyd, men med mikrobølger som går med lyshastigheten, c = 3·10⁸ m/s. Tiden er svært kort (nanosekunder), så elektronikken er mer avansert.

```latex
a = \frac{c \cdot t}{2} \qquad h = H - a
```

a = avstand fra antennen ned til overflaten, H = avstand fra antennen til bunnen (nullpunktet). Eksempel: H = 6 m og t = 26,7 ns gir a = 3·10⁸ × 26,7·10⁻⁹ / 2 = 4,0 m, så h = 2,0 m.

Guided radar sender pulsen langs en stav eller wire som henger ned i mediet. Pulsen reflekteres der staven går inn i væsken. Det gir et sterkere ekko og fungerer også med skum, turbulens og skilleflater mellom to væsker.

**Hvilke instrumenter og komponenter som inngår:** Radartransmitter med antenne (horn- eller stavantenne) eller bølgeleder (stav/wire) for guided radar, innebygd måleomformer med 4–20 mA og ofte HART, kabel til PLS. Tilkobling med flens i tanktaket.

**Hvor instrumentet er plassert:** I toppen av tanken, rettet rett ned, unna tankveggen, innløp og omrører. Fri radar kan også monteres over åpne renner og kummer i vann- og avløpsanlegg. Guided radar monteres i toppen med staven ned i tanken.

**Fordeler:**

- Berøringsfri (fri radar), ingen bevegelige deler
- Svært nøyaktig
- Lite påvirket av temperatur, trykk, damp og støv – virker også i vakuum
- Uavhengig av tettheten til mediet
- Guided radar takler skum, turbulens og skilleflater

**Ulemper:**

- Dyrere enn ultralyd
- Medier med lav ε (f.eks. olje, enkelte pulver) gir svakt ekko
- Skum kan dempe signalet for fri radar
- Falske ekko fra innvendige deler må filtreres bort ved oppsett
- Guided radar: staven er i kontakt med mediet og kan få belegg

## Kapasitiv nivåmåling

**Navnet på metoden:** Kapasitiv nivåmåling (nivå gjennom endring av kapasitans). Kan brukes både kontinuerlig og som grensebryter.

*Diagram: Kapasitansen øker når væsken dekker staven (kapasitiv måling · stav og tankvegg danner en kondensator)*

luft: εr ≈ 1 · væske: εr høyere\
LT\
l\
målestav = plate 1\
tankvegg = plate 2\
C = ε · A / l\
l er fast, ε endres med nivået\
høyere nivå → større C → høyere mA

Staven henger fra toppen. Jo mer av staven som er dekket av væske, desto større blir kapasitansen.

**Grunnleggende virkemåte for instrumentet:** En målestav og tankveggen (eller en referansestav) danner de to «platene» i en kondensator. Instrumentet måler kapasitansen mellom dem:

```latex
C = \varepsilon \frac{A}{l} \qquad \varepsilon = \varepsilon_0 \cdot \varepsilon_r
```

A = arealet som virker, l = avstanden mellom staven og veggen, ε = dielektrisiteten til stoffet mellom dem.

**Hvordan målemetoden fungerer:** Luft har εr ≈ 1, mens vann har εr ≈ 80 og olje ca. 2–4. Når nivået stiger, erstatter væske luften rundt staven, og kapasitansen øker. Avstanden l er fast, så endringen i C er direkte et mål på hvor mye av staven som er dekket. Måleomformeren gjør om endringen til 4–20 mA. Instrumentet må kalibreres for mediet, fordi εr er forskjellig fra stoff til stoff.

**Hvilke instrumenter og komponenter som inngår:** Målestav (ofte isolert med teflon/PTFE ved ledende væsker), eventuelt en referansestav eller rør rundt staven når tanken ikke er av metall, måleomformer med 4–20 mA, kabel til PLS.

**Hvor instrumentet er plassert:** Kontinuerlig måling: staven henger loddrett ned fra toppen av tanken og går helt ned til nullpunktet. Grensebryter: en kort stav monteres på siden av tanken i den høyden alarmen skal gå (høyt eller lavt nivå).

**Fordeler:**

- Ingen bevegelige deler, robust
- Tåler høye temperaturer og trykk
- Fungerer også på pulver, granulat og andre faste stoffer
- Rimelig og enkel

**Ulemper:**

- Avhengig av mediets dielektrisitet – endres εr (temperatur, fuktighet, blanding), blir målingen feil
- Belegg og avleiringer på staven gir feil
- Må kalibreres for hvert medium
- Staven er i kontakt med mediet

## Veiing

**Navnet på metoden:** Nivåmåling med veiing (veieceller).

*Diagram: Veiecellene bærer hele tanken og måler massen (veiing · tanken står på veieceller, signalet går via summeringsboks til forsterker)*

innhold, masse m\
innløp · fleksibel tilkobling\
veieceller med strekklapper (3–4 stk.)\
summeringsboks · veieforsterker → 4–20 mA\
h = m / (ρ · A)\
A = tankens tverrsnitt

Rørene kobles til med fleksible forbindelser, ellers tar de opp noe av vekten.

**Grunnleggende virkemåte for instrumentet:** En veiecelle er et metallegeme med strekklapper limt på. Når tanken blir tyngre, deformeres metallet litt, og strekklappene strekkes eller trykkes sammen. Da endres resistansen:

```latex
R = \frac{\rho \, l}{A}
```

(ρ her er resistivitet, ikke tetthet.) Strekklappene er koblet i en Wheatstone-bro, som gir en liten spenning som er proporsjonal med vekten.

**Hvordan målemetoden fungerer:** Tanken står på (eller henger i) veieceller, vanligvis tre eller fire. Signalene fra cellene summeres i en summeringsboks, og veieforsterkeren gjør om summen til 4–20 mA. Først trekkes vekten av den tomme tanken fra (tarering). Da måles massen av innholdet direkte. Kjenner man tettheten og tankens tverrsnitt, kan masse regnes om til volum og nivå:

```latex
V = \frac{m}{\rho} \qquad h = \frac{V}{A}
```

**Hvilke instrumenter og komponenter som inngår:** Veieceller med strekklapper (3–4 stykker), monteringssett, summeringsboks (koblingsboks), veieforsterker/måleomformer med 4–20 mA, kabel til PLS. Fleksible slanger eller kompensatorer på rørene inn og ut av tanken.

**Hvor instrumentet er plassert:** Under tankens ben eller føtter, eller i opphenget dersom tanken henger. Veiecellene bærer hele tanken. Rør og kabler kobles til med fleksible forbindelser slik at de ikke «bærer» noe av vekten.

**Fordeler:**

- Måler masse direkte – uavhengig av tetthet, temperatur, skum og damp
- Ingen kontakt med mediet
- Uavhengig av tankens form
- Fungerer for væske, pulver og faste stoffer
- Svært nøyaktig

**Ulemper:**

- Dyrt, særlig på store tanker
- Rør og tilkoblinger som er stive, kan ta opp vekt og gi feil
- Påvirkes av vind, vibrasjoner og støt
- Krever solid fundament og riktig mekanisk montasje
- Gir nivå bare hvis tettheten er kjent

## Flottørbryter

**Navnet på metoden:** Grenseverdimåling med flottørbryter (av/på-giver). Gir bare et digitalt signal, ikke en kontinuerlig verdi.

*Diagram: Flottøren løftes av væsken og slår om bryteren (flottørbrytere · høynivå og lavnivå på tankveggen)*

væske\
Høynivåbryter · flottøren henger i luft → bryter ikke påvirket\
Lavnivåbryter · flottøren løftet av væsken → bryter slått om\
Magnet i flottøren trekker reed-kontaktene sammen · Signal: av/på til PLS eller relé (NO eller NC)\
Pumpe startes og stoppes mellom lav- og høynivå

Bryterne sitter på tankveggen i den høyden grenseverdien skal ligge. De gir bare av/på, ikke en nivåverdi.

**Grunnleggende virkemåte for instrumentet:** En flottør (et lett, hult legeme) flyter på væsken. I flottøren sitter en permanentmagnet. Når flottøren beveger seg forbi en reed-bryter (magnetbryter), trekker magnetfeltet kontaktene sammen eller fra hverandre. Andre typer har en vippeflottør i kabel med en kule- eller mikrobryter inni som slår om når flottøren vipper.

**Hvordan målemetoden fungerer:** Når nivået når bryterpunktet, løfter væsken flottøren, og bryteren slår om. Signalet går til PLS eller direkte til en kontaktor, og brukes som alarm eller til å starte og stoppe pumper og ventiler. Med to brytere (lavt og høyt nivå) kan en pumpe styres mellom et start- og et stoppnivå. Bryteren kan kobles som NO (normalt åpen) eller NC (normalt lukket). Ved alarmer brukes ofte NC, slik at et kabelbrudd gir alarm.

**Hvilke instrumenter og komponenter som inngår:** Flottør med magnet, reed-bryter i en stav (eller vippeflottør med kabel), kabel, relé eller digital inngang i PLS. I Ex-område: egensikker krets med barriere.

**Hvor instrumentet er plassert:** På siden av tanken i den høyden grenseverdien skal være, eller i toppen med en stav ned til riktig høyde. En vippeflottør henger i kabelen ned i tanken eller pumpegropen. Typisk brukt som høy- og lavnivåalarm, og som vern i elektrokjeler (tørrkokingsvern).

**Fordeler:**

- Enkel og billig
- Lett å forstå og feilsøke
- Trenger ingen strømforsyning (potensialfri kontakt)
- Pålitelig til alarm og enkel pumpestyring

**Ulemper:**

- Bare av/på – ingen kontinuerlig nivåverdi
- Bevegelige deler som kan sette seg fast (slam, belegg, is)
- Avhengig av tetthet – flottøren må flyte i mediet
- Uegnet ved mye turbulens, skum eller tyktflytende medier

## Vibrasjon/resonans (stemmegaffel)

**Navnet på metoden:** Grenseverdimåling ved endring av resonans, med vibrasjonsgaffel (stemmegaffel). Gir av/på-signal.

*Diagram: Frekvensen faller når gaffelen dekkes av mediet (stemmegaffel · fri i luft og dekket av mediet)*

medium\
I luft (fri) · svinger på egenfrekvensen → ingen alarm\
Dekket av mediet · dæmpet, lavere frekvens → bryteren slår om\
Piezoelement driver og måler svingningen

Øverste gaffel er i luft og svinger fritt. Nederste gaffel er dekket, svingningen dæmpes og utgangen slår om.

**Grunnleggende virkemåte for instrumentet:** Et piezoelement får gaffelen til å vibrere på sin egenfrekvens (resonansfrekvensen), typisk noen hundre Hz til ca. 1 kHz. Et annet piezoelement måler vibrasjonen hele tiden.

**Hvordan målemetoden fungerer:** I luft svinger gaffelen fritt på egenfrekvensen. Når mediet dekker gaffelen, blir det tyngre for den å svinge. Da faller frekvensen (eller amplituden), fordi mediet demper og «henger på» gaffelen. Elektronikken ser endringen og slår om utgangen. Det er bare endringen som måles, ikke en nivåverdi. Instrumentet overvåker også seg selv: stopper vibrasjonen helt (brudd, korrosjon), gir det feilsignal.

**Hvilke instrumenter og komponenter som inngår:** Vibrasjonsgaffel med piezoelementer og innebygd elektronikk, utgang som relé, transistor/PNP eller NAMUR-signal, kabel til PLS eller sikkerhetssystem. I Ex-område: egensikker utførelse med barriere eller isolator.

**Hvor instrumentet er plassert:** På siden av tanken i den høyden grenseverdien skal ligge (høynivå- eller lavnivåalarm), eller ovenfra med forlenget rør. Også i rør som tørrkjøringsvern for pumper. Gaffelen monteres slik at mediet kan renne fritt av, normalt med tindene loddrett når den står på siden.

**Fordeler:**

- Robust, ingen bevegelige mekaniske deler som kan sette seg fast
- Påvirkes lite av skum, turbulens, bobler, trykk, temperatur og tetthet
- Ingen kalibrering eller justering ved installasjon
- Fungerer for både væsker og pulver/granulat
- Egnet i Ex-område og for overfyllingsvern

**Ulemper:**

- Bare grenseverdi – ingen kontinuerlig nivåverdi
- Svært tyktflytende eller klebrige medier kan bli hengende og gi feil signal
- Kraftige vibrasjoner fra anlegget kan i verste fall forstyrre
- Dyrere enn en enkel flottørbryter

## Radioaktiv nivåmåling

**Navnet på metoden:** Radiometrisk nivåmåling (nivåmåler basert på radioaktiv stråling). Kan brukes kontinuerlig og som grenseverdi.

*Diagram: Jo høyere nivå, desto mindre stråling når detektoren (radioaktiv måling · kilde på én side, stavdetektor på motsatt side)*

medium demper strålingen\
Strålekilde · i blybeholder (Cs-137)\
Stavdetektor · teller strålingen → 4–20 mA\
Alt sitter utenpå tanken – ingenting går inn i prosessen

Strålingen går tvers gjennom tanken. Mediet stopper en del av den, så detektoren måler mindre jo høyere nivået er.

**Grunnleggende virkemåte for instrumentet:** En strålekilde (vanligvis Cesium-137 eller Kobolt-60) sender gammastråling gjennom tanken. På motsatt side sitter en detektor (scintillator) som teller hvor mye stråling som kommer gjennom.

**Hvordan målemetoden fungerer:** Strålingen dempes når den går gjennom mediet. Jo høyere nivået er, desto mer av strålingen stoppes, og desto mindre måler detektoren. For kontinuerlig måling brukes en lang stavdetektor langs tankens høyde: strålingen som når frem er da et mål på nivået. For grenseverdi brukes en punktkilde og en punktdetektor i samme høyde: strålingen faller kraftig når mediet kommer mellom dem. Måleomformeren gjør om tellingen til 4–20 mA eller av/på.

**Hvilke instrumenter og komponenter som inngår:** Strålekilde i en skjermet beholder av bly med lukker, detektor (punkt- eller stavdetektor) med måleomformer, kabel til PLS. I tillegg krav om strålevernansvarlig, skilting, avsperring og godkjenning fra Direktoratet for strålevern og atomsikkerhet (DSA).

**Hvor instrumentet er plassert:** Helt utenpå tanken. Kilden monteres på den ene siden og detektoren på motsatt side, slik at strålen går tvers gjennom tanken. Ingenting går inn i prosessen.

**Fordeler:**

- Helt berøringsfri – måler gjennom tankveggen
- Kan monteres og byttes uten å åpne tanken eller stoppe prosessen
- Fungerer der ingen andre metoder virker: ekstreme trykk og temperaturer, giftige, eksplosive eller svært aggressive medier, tykke vegger
- Ingen slitasje eller belegg på sensoren

**Ulemper:**

- Radioaktiv kilde krever strålevern, oppæring, kontroller og strenge regler
- Dyrt å kjøpe, drifte og avhende (kilden må leveres som radioaktivt avfall)
- Kilden svekkes over tid og må kompenseres eller byttes
- Påvirkes av tetthet og belegg på tankveggen
- Brukes derfor bare når andre metoder ikke fungerer

## Sammenligning av metodene

Tabellen er en rask oversikt når du skal velge og begrunne metode i en oppgave.

| Metode | Type måling | Kontakt med mediet | Avhengig av tetthet | Typisk bruk |
| --- | --- | --- | --- | --- |
| Hydrostatisk | Kontinuerlig | Ja | Ja | Åpne og lukkede tanker, brønner |
| Boblerør | Kontinuerlig | Røret, ikke transmitteren | Ja | Slam, aggressive og forurensede væsker |
| Ultralyd | Kontinuerlig | Nei | Nei | Åpne tanker, kummer, renner |
| Radar | Kontinuerlig | Nei (guided: staven) | Nei | Prosesstanker, trykk, damp, vakuum |
| Kapasitiv | Kontinuerlig eller grense | Ja | Nei (men av εr) | Pulver, granulat, væsker med kjent εr |
| Veiing | Kontinuerlig | Nei | Nei (måler masse) | Batch-tanker, siloer, næringsmiddel |
| Flottørbryter | Grense (av/på) | Ja | Ja | Alarm, pumpestyring, elektrokjeler |
| Stemmegaffel | Grense (av/på) | Ja | Nei | Overfyllingsvern, tørrkjøringsvern, Ex |
| Radioaktiv | Kontinuerlig eller grense | Nei | Ja | Ekstreme prosesser der ingen andre virker |

# Nivåmåling – kort versjon (1 A4)

V = virkemåte · M = slik måles nivået · K = komponenter · P = plassering · + fordeler · − ulemper

**1. Hydrostatisk** V: Membran i transmitteren bøyes av væsketrykket. M: p = ρgh → h = p/ρg. Lukket tank: d/p-celle, h = (pₕ − pₗ)/ρg. K: PT eller d/p-celle, manifold, impulsrør. P: Bunn av tank (LP-rør til toppen på lukket tank).

- Enkel, billig, åpen og lukket tank. − Avhengig av tetthet, kontakt med mediet.

**2. Boblerør (indirekte hydrostatisk)** V: PT måler lufttrykket i et rør. M: Luft bobler ut nederst; lufttrykket = ρgh ved rørenden. K: Rør, luft, regulator, PT. P: Rør fra toppen ned til bunnen, PT utenfor tanken.

- Ingen kontakt med mediet, bra for slam. − Bruker luft, avhengig av tetthet, røret kan tettes.

**3. Ultralyd** V: Sender lydpuls, måler tiden til ekkoet. M: hₛ = v·t/2, h = avstand utløp–sensor − hₛ. K: Ultralydsensor med temp.kompensering. P: Toppen av tanken, unna vegger og innløp.

- Berøringsfri, billig, uavhengig av tetthet. − Påvirkes av damp, skum, temperatur; dødsone; ikke vakuum.

**4. Radar** V: Sender mikrobølger, måler tiden til ekkoet. M: a = c·t/2, h = H − a. Guided: pulsen følger en stav. K: Radar med horn- eller stavantenne. P: Toppen av tanken.

- Berøringsfri, nøyaktig, tåler trykk, temp. og damp. − Dyrere, svakt ekko ved lav ε og skum.

**5. Kapasitiv** V: Stav og tankvegg = kondensator, C = ε·A/l. M: Væske har høyere ε enn luft → C øker med nivået. K: Målestav, måleomformer. P: Stav fra toppen (kontinuerlig) eller på siden (grense).

- Ingen bevegelige deler, også pulver. − Avhengig av ε, belegg gir feil, må kalibreres.

**6. Veiing** V: Strekklapper i veieceller endrer resistans med vekten. M: Måler massen m → h = m/(ρ·A). K: 3–4 veieceller, summeringsboks, veieforsterker. P: Under tankens bein.

- Uavhengig av tetthet, skum og tankform. − Dyrt, rør må være fleksible, påvirkes av vind og vibrasjon.

**7. Flottørbryter (grenseverdi)** V: Magnet i flottør slår om en reed-bryter. M: Væsken løfter flottøren ved bryterpunktet → av/på. K: Flottør, reed-bryter, relé/PLS. P: Tankveggen i høyden for høy- eller lavnivå.

- Enkel, billig, pumpestyring. − Bare av/på, bevegelige deler kan sette seg fast.

**8. Vibrasjon/stemmegaffel (grenseverdi)** V: Piezo får gaffelen til å svinge på egenfrekvens. M: Dekket av mediet → dempet, lavere frekvens → slår om. K: Vibrasjonsgaffel med elektronikk. P: Tankveggen i grensehøyden, eller i rør.

- Robust, ingen kalibrering, Ex-område. − Bare av/på, klebrige medier kan gi feil.

**9. Radioaktiv** V: Gammastråling (Cs-137) dempes av mediet. M: Høyere nivå → mindre stråling til detektoren. K: Strålekilde i blybeholder, stavdetektor. P: Utenpå tanken, kilde og detektor på hver sin side.

- Helt berøringsfri, ekstreme prosesser. − Strålevern, dyrt, strenge regler.
