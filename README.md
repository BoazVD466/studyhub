# StudyHub

Eén startpagina voor al je studieapps. Gemaakt met React, TypeScript, Tailwind CSS en Vite.

## Een vak toevoegen of aanpassen

Alles staat in **`src/vakken.ts`**. Kopieer een blok en pas het aan:

```ts
{
  naam: "Elektronica",
  beschrijving: "Korte zin over wat je in deze studieapp kan oefenen.",
  inhoud: "Waar het vak over gaat, in één of twee zinnen.",
  jaar: 2,
  semester: 1,
  icoon: "schakeling",
  modules: ["Theorie", "Oefeningen"],
  url: "/elektronica/",
  verborgen: false,
},
```

- De kaart en het boek op de startpagina verschijnen vanzelf (de stapel toont de eerste 6 vakken).
- `inhoud`, `jaar` en `semester` verschijnen bij Over StudyHub. Je mag ze weglaten.
- `url: ""` toont "Binnenkort beschikbaar" in plaats van de knop.
- `url` is het adres van de studieapp op deze website. Een gewone link (`https://...`) mag ook.
- `verborgen: true` haalt het vak tijdelijk van de website.
- Iconen: `pv-diagram`, `balk`, `chip`, `regelkaart`, `sensor`, `motor`, `schakeling`, `tandwiel`, `code`, `boek`, `formule`, `kolf`.

## De studieapps

Elke studieapp blijft een losse app en zit als ZIP in de map **`apps`**. Pak die niet uit: dat gebeurt vanzelf bij het bouwen.

- `apps/sterkteleer.zip` komt online op `/sterkteleer/`.
- Een app bijwerken: vervang haar ZIP door een nieuwe met dezelfde naam.
- Een app toevoegen: zet een ZIP in `apps` met `index.html` rechtstreeks erin, en voeg het vak toe in `src/vakken.ts`.

De apps zijn kopieën van de Claude Artifacts. Pas je een Artifact aan, dan verandert de website niet vanzelf mee.
Open antwoorden verbeter je hier zelf met het modelantwoord. De voortgang wordt per browser bewaard.

## Online zetten met Vercel

1. Pak de ZIP uit. Maak op github.com een nieuwe repository en upload de uitgepakte bestanden (niet de ZIP zelf, en zonder `node_modules`).
2. Meld je op vercel.com aan met GitHub, kies **Add New > Project** en selecteer de repository.
3. Klik op **Deploy**. Vercel herkent Vite vanzelf.

Daarna kan je `src/vakken.ts` gewoon op github.com bewerken. Na elke wijziging zet Vercel de nieuwe versie online.
Zit er een tikfout in het bestand, dan mislukt de build en blijft de vorige versie online.

## Lokaal bekijken

Je hebt Node.js 22 of nieuwer nodig.

```
npm install
npm run dev
```

## Kleuren aanpassen

Alle kleuren staan bovenaan in `src/index.css`.
