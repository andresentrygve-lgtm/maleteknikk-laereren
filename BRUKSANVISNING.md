# Måleteknikk-læreren – bruksanvisning

En personlig lærer for *Instrumentering og måleteknikk* (kap. 7–11). Appen kjører på PC-en din, og du bruker den på iPaden via nettleseren.
Alt den kan, bygger på mappen `notater/` og sluttprøvene. Den finner ikke på eget pensum.

---

## 1. Oppstart (første gang, ca. 5 min)

**Du trenger:** Node.js 20 eller nyere (https://nodejs.org, velg LTS) og en API-nøkkel fra Anthropic.

1. Pakk ut mappen et fast sted, f.eks. `C:\maleteknikk`.
2. Gå inn i mappen `app` og kopier `.env.example` til en ny fil som heter `.env`.
3. Åpne `.env` i Notisblokk og lim inn nøkkelen din etter `ANTHROPIC_API_KEY=`. Lagre filen.
   - Nøkkelen ligger bare i `.env` på PC-en. Den sendes aldri til nettleseren eller iPaden.
   - Ikke del `.env` med noen. Den står i `.gitignore`.
   - Har du ingen nøkkel? Lag en på https://platform.claude.com → *API keys*. Du må ha kreditt på kontoen, f.eks. 5 USD.
4. **Start appen** med én av disse:
   - Dobbeltklikk `start.bat` i hovedmappen (Mac: `start.command`). Første gang installerer den pakkene selv.
   - Eller i et terminalvindu:

```bash
cd app
npm install
npm start
```

Vinduet viser noe slikt:

```
På denne PC-en:   http://localhost:3000
På iPad/mobil:    http://192.168.1.23:3000   (samme Wi-Fi)
```

La vinduet stå åpent mens du bruker appen. Stopp med **Ctrl+C**.

> Uten nøkkel starter appen i **demo-modus**. Da får du eksempelsvar, så du kan prøve skjermene uten å betale.

Første gang appen åpnes, spør den hva du heter. Læreren bruker navnet ditt. Du kan endre det under **Mer**.

### Oppdatere til ny versjon

Appen viser **«Ny versjon er klar»** på startskjermen og under **Mer** når det finnes en ny versjon.

1. Stopp appen (Ctrl+C i det svarte vinduet).
2. Dobbeltklikk **`oppdater.bat`** i hovedmappen (Mac: `oppdater.command`). Den henter nyeste versjon fra GitHub.
3. Start appen igjen, og last siden på nytt på iPaden.

Nøkkelen (`app/.env`) og fremgangen (`app/data/`) blir ikke rørt, og ingen filer slettes. **Ikke slett mappen før du oppdaterer**, for da mister du nøkkelen og fremgangen.

---

## 2. Bruke appen på iPaden

1. PC-en og iPaden må være på **samme Wi-Fi**.
2. Åpne **Safari** på iPaden og skriv adressen fra vinduet, f.eks. `http://192.168.1.23:3000`.
3. **Legg til på Hjem-skjerm:** del-knappen → «Legg til på Hjem-skjerm». Da åpnes appen i fullskjerm, som en vanlig app.
4. Første gang du starter fra Windows, kan brannmuren spørre om tilgang for Node.js. Velg **Tillat på private nettverk**.

### Skrive for hånd

iPad 5. generasjon støtter ikke Apple Pencil, så appen er laget for **finger eller en enkel kapasitiv penn**:

| Gjør | Slik |
|---|---|
| Skrive / tegne | Én finger (eller penn) |
| Rulle og zoome | To fingre |
| Angre | Trykk kort med to fingre, eller ↶-knappen |
| Viskelær, farger, tykkelse | Verktøylinja øverst |
| Flere ark | «Ny side» |
| Bilde av et papirark | «Foto» nederst (bruk kameraet eller bildebiblioteket) |

**Tips:**
- En **kapasitiv penn med gummi- eller fibertupp** (ca. 100 kr) gir mye penere skrift enn fingeren.
- En **tegnehanske** (to-finger-hanske, ca. 50–100 kr) hindrer at håndflaten lager streker.
- Knappen med **hånd-ikonet** bytter mellom «Finger tegner» og «Bare penn tegner». Den andre modusen er for nyere iPader med Apple Pencil.
- Det du skriver lagres automatisk på iPaden. Du kan lukke og fortsette senere.
- Du kan også skrive på papir og ta bilde. Bruk god belysning, ta bildet rett ovenfra, og skriv med mørk penn.

### «Les og rett» – slik virker det

1. Trykk **Les og rett**. Arket beskjæres, komprimeres og sendes til Claude.
2. **Steg 1 – tolkningen:** du ser hva som ble lest. Formlene vises pent, skissene er beskrevet med ord, og usikre steder er merket. **Rett opp feillesninger her** før du går videre. Det koster ingenting ekstra.
3. **Steg 2 – rettingen:** du får poeng per deloppgave, med steg-for-steg-vurdering. Du får delpoeng og følgefeil som en sensor ville gitt. Rettingen viser også fallgruvene du gikk i, og hva du bør øve på.
4. Ved «tegn og forklar» sjekker appen de **6 punktene** (navn · grunnleggende virkemåte · hvordan metoden fungerer · instrumenter/komponenter · plassering · fordeler/ulemper) og sier hvilke som mangler.

---

## 3. Skjermene

| Skjerm | Hva |
|---|---|
| **I dag** | Dagens punkter fra studieplanen, nedtelling, kort som skal repeteres og svakeste tema |
| **Lærer** | Chat. Ett tema om gangen: kort forklaring → skisse → eksempel → et kontrollspørsmål til deg. Står du fast, får du hint i trinn. Blyant-knappen lar deg skrive spørsmålet for hånd. |
| **Oppgaver** | Prøvene A, B, C og 2 BAN, pluss **nye varianter med nye tall** (tank, nivå, temperatur, strømning, kalibrering, begreper). Fallgruvene er med: kg/l → kg/m³, maks fyllnivå, K → °C, negativ zero, tetthet som lurefelle. Hint 1 → hint 2 → løsning er gratis (ligger i appen). |
| **Prøve** | Hel prøve med 3 oppgaver på tid. Lever, sjekk tolkningen, og få poeng og prosent med *bestått ved 40 %*. |
| **Kort** | Flashcards med repetisjon: det du kan, kommer sjeldnere. |
| **Skisser** | Alle skissene fra A4-arkene dine (66 stk.), sortert etter tema og søkbare. Trykk på en skisse for å se den stort med stikkordene V/M/K/P/+/−. Skissene dukker også opp av seg selv i notatene, på baksiden av flashcards, under løsningene og når læreren forklarer. |
| **Formler** | Alle formlene med snudde versjoner, og kalkulatorer for 4–20 mA, ρgh, Pt100, q = A·v, tid, Bernoulli, Reynolds, blanding og RSS |
| **Fremgang** | Mestring per tema, prøvehistorikk og hele 3-ukersplanen med avkrysning |
| **Mer** | α for Pt100 (sett den som står på arket ditt), prøvedato, forbruk i kroner, og lesing av notatene |

---

## 4. Hva koster det?

Appen bruker **Claude Sonnet 5.6**. Kostnaden vises på knappene før du trykker, og den faktiske kostnaden vises etterpå. Alt er samlet under **Mer**.

| Handling | Ca. pris |
|---|---|
| «Les og rett» av en deloppgave | 0,5–1 kr (første gang i en økt ca. 2 kr, fordi notatene lastes inn. Deretter caches de i 1 time) |
| Ett svar fra læreren | 0,2–0,5 kr (første svar i en økt ca. 1,7 kr) |
| Rette en hel prøve | ca. 3–5 kr |
| Hint, løsninger, nye varianter, flashcards, formler | **gratis** (ingen API-kall) |

Et realistisk forbruk fram til prøven er rundt **50–150 kr**. Du kan sette en månedsgrense på https://platform.claude.com.
Prisene står i `.env` og kan endres hvis Anthropic endrer dem.

---

## 5. Bruke appen utenfor hjemmet (gratis)

Den enkleste og tryggeste måten er **Tailscale** (gratis for privat bruk). Da når iPaden PC-en din fra skolen eller via mobildata, uten at appen ligger åpent på internett.

1. Installer Tailscale på PC-en (https://tailscale.com/download) og på iPaden (App Store). Logg inn med samme konto på begge.
2. Kjør dette på PC-en (i et nytt terminalvindu mens appen kjører):

```bash
tailscale serve --bg 3000
```

3. Tailscale viser en adresse som `https://din-pc.tailnet-navn.ts.net`. Åpne den på iPaden.
   Du får HTTPS, så appen kan også fungere delvis uten nett (appskallet caches).
4. Vil du ha et ekstra passord? Skriv `APP_PASSWORD=dittpassord` i `.env` og start appen på nytt.

PC-en må være på og appen må kjøre. Bruk gjerne innstillingen «Ikke gå i dvale når tilkoblet strøm».

> Ikke bruk `tailscale funnel`. Da blir appen åpen for hele internett, og andre kan bruke opp API-kreditten din.

---

## 6. Feilsøking

| Problem | Løsning |
|---|---|
| iPaden finner ikke siden | Sjekk at begge er på samme Wi-Fi (ikke gjestenett). Bruk IP-adressen fra vinduet, ikke `localhost`. Tillat Node.js i Windows-brannmuren: *Windows-sikkerhet → Brannmur → Tillat en app gjennom brannmuren → Node.js → Privat*. |
| IP-adressen har endret seg | Start appen på nytt og les ny adresse. (Du kan gi PC-en fast IP i ruteren.) |
| «Demo-modus» vises | `.env` mangler, ligger feil sted (skal ligge i mappen `app`), eller nøkkelen er tom. Start appen på nytt etter at du har endret `.env`. |
| «API-nøkkelen ble avvist» | Sjekk at hele nøkkelen er limt inn, uten mellomrom eller anførselstegn. |
| «Kontoen mangler kreditt» | Fyll på under *Billing* på https://platform.claude.com. |
| Feil lesing av håndskrift | Rett i tolkningsvinduet før «Rett nå». Skriv større, bruk «Tykk» strek, og ha én formel per linje. |
| Håndflaten lager streker | Bruk tegnehanske, eller zoom inn og skriv lenger opp på arket. Trykk kort med to fingre for å angre. |
| Port 3000 er opptatt | Sett `PORT=3001` i `.env`. |
| Noe ser rart ut etter en oppdatering | Lukk appen helt på iPaden og åpne den igjen (eller last siden på nytt). |
| Starte helt på nytt | Stopp appen og slett `app/data/db.json`. Det sletter fremgang, forsøk og chatter. Appen tar også en daglig sikkerhetskopi: `app/data/db-ÅÅÅÅ-MM-DD.bak`. Gi den nytt navn til `db.json` for å gå tilbake til den dagen. |

---

## 7. Viktig å vite

- **Datamaskinen er hjernen:** fremgang, forsøk og chatter lagres i `app/data/db.json` på PC-en. Kladdene du skriver, lagres på iPaden.
- **α for Pt100:** standard er 3,91·10⁻³ (ark 23.11.26). Bytt under **Mer** hvis arket på prøven har en annen verdi. Retteren godtar alle tre så lenge du skriver hvilken du bruker.
- **Poengene er anslag.** De ekte prøvene oppgir ikke poeng per oppgave, så fordelingen er satt til ca. 25 / 35 / 40.
- **Bestått-grensen:** appen bruker 40 %. Studieheftet nevner E = 35 %. Spør læreren hvis du er usikker.
- **Hull i materialet:** OSI-modellen står bare med navnene på de 7 lagene i notatene. Skissen på signal-arket viser lagene, men ikke hva hvert lag gjør, så les s. 155 i boka. Selvstudiet sier «1–5 V og 1–10 V», mens studieheftet sier «0(2)–10 V». - **Sluttprøvene:** lærerens prøver med løsningsforslag er ikke med i delingsversjonen. Der lager appen oppgaver og prøver med nye tall i samme stil.
- **Mer stoff:** Har du mer, legg det som en `.md`-fil i `notater/`, så tar læreren det med automatisk (etter omstart).
