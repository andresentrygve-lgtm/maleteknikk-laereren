# Måleteknikk-læreren

En personlig lærer for **Instrumentering og måleteknikk** (kap. 7–11 + selvstudium kap. 5–6), laget for sluttprøven.
Appen kjører på din egen PC, og du bruker den i nettleseren på PC, iPad eller mobil.

- **Skriv for hånd** (finger eller penn) eller ta bilde av arket. Trykk **«Les og rett»**, og svaret blir tolket og rettet med delpoeng, slik en sensor ville gjort det.
- **Lærer-chat** som forklarer ett tema om gangen, med skisser og hint i trinn.
- **Oppgaver med nye tall hver gang** (tank, nivå, temperatur, strømning, kalibrering, begreper) og **prøvemodus på tid**.
- **Flashcards**, **studieplan** fram til prøven, **formelark med kalkulatorer** og **skisser** fra notatarkene.

🎬 **Se en kort film av appen:** [film/maleteknikk-laereren-demo.mp4](film/maleteknikk-laereren-demo.mp4) (1½ min)

## Kom i gang (ca. 10 minutter)

**Du trenger:**
1. **Node.js** (LTS) fra https://nodejs.org. Installer med standardvalgene.
2. **En API-nøkkel** fra Anthropic: https://platform.claude.com → *API keys*. Legg inn litt kreditt, f.eks. 5 USD. Det rekker langt (se pris under).

**Windows**
1. Last ned: grønn **Code**-knapp → **Download ZIP**. Pakk ut, f.eks. til `C:\maleteknikk`.
2. Dobbeltklikk **`start.bat`**. Første gang installerer den det som trengs og lager filen `app\.env`.
3. Lukk vinduet. Åpne `app\.env` i Notisblokk og lim inn nøkkelen etter `ANTHROPIC_API_KEY=`. Lagre filen.
   (Ser du ikke `.env`? Velg *Vis → Vis → Skjulte elementer* i Filutforsker.)
4. Dobbeltklikk **`start.bat`** igjen. Vinduet viser adressen appen kjører på. La vinduet stå åpent.

**Mac:** som over, men bruk **`start.command`**. Første gang: høyreklikk → *Åpne*, siden filen ikke kommer fra App Store.

**På iPad eller mobil:** vær på samme Wi-Fi som PC-en og åpne adressen vinduet viser, f.eks. `http://192.168.1.23:3000`.
Legg siden til på Hjem-skjermen, så åpnes den som en app. Tillat Node.js i Windows-brannmuren hvis den spør.

Første gang appen åpnes, spør den hva du heter. Læreren bruker navnet ditt.

## Oppdatering

Når det kommer en ny versjon, viser appen **«Ny versjon er klar»**.
1. Stopp appen (Ctrl+C i det svarte vinduet).
2. Dobbeltklikk **`oppdater.bat`** (Mac: `oppdater.command`).
3. Start appen igjen.

Nøkkelen (`app/.env`) og fremgangen din (`app/data/`) blir **ikke** rørt. **Ikke slett mappen** før du oppdaterer.

## Hva koster det?

Du betaler selv for din egen bruk med din egen nøkkel. Prisen vises på knappene før du trykker.
- «Les og rett» av en deloppgave: ca. 0,5–2 kr
- Et svar fra læreren: ca. 0,2–0,5 kr
- Hint, løsninger, nye oppgaver, flashcards, formler og skisser: **gratis**

Realistisk forbruk fram til prøven er 50–150 kr. Du kan sette en grense på platform.claude.com.
Uten nøkkel starter appen i **demo-modus** med eksempelsvar, så du kan prøve den gratis først.

## Godt å vite

- **Lærerens materiale er ikke med:** sluttprøvene med løsningsforslag, lysbildene og studieveiledningene.
  Oppgavene i appen lages med nye tall hver gang, i samme stil som prøvene (begreper · én måletype i dybden · tank-case).
- **Ikke del `app/.env`** med noen. Med nøkkelen kan andre bruke kreditten din.
- Læreren svarer bare ut fra notatene i `notater/` og sier fra hvis noe ikke står der.
  Mer stoff kan du legge inn som en `.md`-fil i `notater/` (start appen på nytt etterpå).
- Alt om bruk, iPad, nett utenfor hjemmet og feilsøking står i **[BRUKSANVISNING.md](BRUKSANVISNING.md)**.

Appen er laget av en medstudent med hjelp fra Claude. Feil og forslag kan meldes som *Issues* her på GitHub.
