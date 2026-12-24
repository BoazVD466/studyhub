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
  url: "https://claude.ai/artifact/...",
  verborgen: false,
},
```

- De kaart en het boek op de startpagina verschijnen vanzelf (de stapel toont de eerste 6 vakken).
- `inhoud`, `jaar` en `semester` verschijnen bij Over StudyHub. Je mag ze weglaten.
- `url: ""` toont "Binnenkort beschikbaar" in plaats van de knop.
- Studieapps openen in hetzelfde tabblad. Als Claude Artifact toont StudyHub ze in de eigen pagina, met een knop terug. Op Vercel gaat de bezoeker naar de link van de app en keert terug met de terugknop.
- `verborgen: true` haalt het vak tijdelijk van de website.
- Iconen: `pv-diagram`, `balk`, `chip`, `regelkaart`, `sensor`, `motor`, `schakeling`, `tandwiel`, `code`, `boek`, `formule`, `kolf`.

Let op: zet elke Artifact eerst op openbaar via **Share**. Anders kunnen je vrienden de link niet openen.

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
