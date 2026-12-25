# Nivåmåling – målemetoder V = virkemåte · M = slik måles nivået · K = komponenter · P = plassering · + fordeler · − ulemper

## 1. Hydrostatisk

**V:** Membran i transmitteren bøyes av væsketrykket → 4–20 mA.

**M:** p = ρgh → h = p/ρg. Lukket tank: d/p-celle, HP i bunn, LP i topp: h = (pₕ − pₗ)/ρg.

**K:** PT eller d/p-celle, manifold, impulsrør, ev. remote seal.

**P:** Bunnen av tanken, på siden. LP-rør til toppen.

\+ Enkel, billig, åpen og lukket tank.

− Avhengig av tetthet, kontakt med medium, kondens i LP-rør.

## 2. Boblerør (indirekte hydrostatisk)

**V:** PT måler lufttrykket i et rør, aldri i kontakt med væsken.

**M:** Luft presses ut nederst som bobler. Lufttrykket = ρgh ved rørenden → h = p/ρg.

**K:** Boblerør, instrumentluft, regulator, rotameter, PT.

**P:** Rør fra toppen ned til bunnen (= nullpunkt). PT utenfor tanken.

\+ Ingen kontakt med mediet, bra for slam og aggressive væsker, billig.

− Bruker luft hele tiden, avhengig av tetthet, røret kan tettes.

## 3. Ultralyd

**V:** Sender lydpuls, timer stopper når ekkoet kommer tilbake.

**M:** hₛ = v·t/2 (tur–retur). h = avstand utløp–sensor − hₛ. v ≈ 343 m/s, temperaturkorrigeres.

**K:** Ultralydsensor med innebygd måleomformer og temp.føler.

**P:** Toppen av tanken, unna vegger, innløp og omrører.

\+ Berøringsfri, billig, uavhengig av tetthet, lite vedlikehold.

− Påvirkes av damp, skum, støv, temp.; dødsone; virker ikke i vakuum.

## 4. Radar

**V:** Sender mikrobølger, måler tiden til ekkoet fra overflaten.

**M:** a = c·t/2, h = H − a (c = 3·10⁸ m/s). Guided: pulsen følger stav/wire ned i mediet.

**K:** Radartransmitter med horn- eller stavantenne, 4–20 mA/HART.

**P:** Toppen av tanken, rettet ned. Også over åpne renner.

\+ Berøringsfri, nøyaktig, tåler trykk, temp., damp og vakuum.

− Dyrere, svakt ekko ved lav ε og skum (guided er bedre der).

## 5. Kapasitiv

**V:** Målestav og tankvegg er to «plater» i en kondensator: C = ε·A/l.

**M:** Væske har høyere ε enn luft (vann ≈ 80, luft ≈ 1). Høyere nivå → større C → mer mA.

**K:** Målestav (ofte isolert), ev. referanserør, måleomformer.

**P:** Stav fra toppen (kontinuerlig) eller kort stav på siden (grense).

\+ Ingen bevegelige deler, tåler trykk/temp., også pulver.

− Avhengig av ε, belegg gir feil, må kalibreres for mediet.

## 6. Veiing

**V:** Strekklapper i veiecellene endrer resistans (R = ρl/A) når de belastes. Wheatstone-bro.

**M:** Måler massen direkte (tarert). h = m/(ρ·A).

**K:** 3–4 veieceller, summeringsboks, veieforsterker, fleksible rørtilkoblinger.

**P:** Under tankens bein eller i opphenget.

\+ Uavhengig av tetthet, skum, damp og tankform. Ingen kontakt.

− Dyrt, stive rør tar vekt, påvirkes av vind og vibrasjon.

## 7. Flottørbryter (grenseverdi)

**V:** Magnet i flottøren slår om en reed-bryter (eller vippeflottør med mikrobryter).

**M:** Væsken løfter flottøren ved bryterpunktet → av/på. To brytere = start/stopp pumpe. NC brukes ofte til alarm.

**K:** Flottør, reed-bryter, kabel, relé eller digital inngang PLS.

**P:** Tankveggen i høyden for høy- eller lavnivå. Elektrokjeler.

\+ Enkel, billig, trenger ikke strøm, lett å feilsøke.

− Bare av/på, bevegelige deler kan sette seg fast.

## 8. Vibrasjon / stemmegaffel (grenseverdi)

**V:** Piezoelement driver gaffelen på egenfrekvensen og måler svingningen.

**M:** Dekket av mediet → dempet, lavere frekvens → utgangen slår om. Stopper svingningen helt = feilsignal.

**K:** Vibrasjonsgaffel med elektronikk, relé/PNP/NAMUR-utgang.

**P:** Tankveggen i grensehøyden, eller i rør (tørrkjøringsvern).

\+ Robust, ingen kalibrering, tåler skum/bobler, Ex-område.

− Bare av/på, klebrige medier kan gi feil.

## 9. Radioaktiv

**V:** Gammastråling (Cs-137 / Co-60) dempes når den går gjennom mediet. Detektor teller strålingen.

**M:** Høyere nivå → mer demping → mindre stråling til stavdetektoren → nivå.

**K:** Strålekilde i blybeholder, punkt- eller stavdetektor, måleomformer.

**P:** Utenpå tanken, kilde og detektor på hver sin side.

\+ Helt berøringsfri, måler gjennom veggen, ekstreme prosesser.

− Strålevern og strenge regler (DSA), dyrt, kun når annet ikke virker.
