// Pakt de studieapps uit de map "apps" uit, zodat ze mee op de website komen:
// apps/sterkteleer.zip -> /sterkteleer/
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

// Icoon voor het beginscherm en de bezoekersteller van Vercel, ook in elke studieapp.
const teller = '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">\n<script defer src="/_vercel/insights/script.js"></script>\n</head>';

const hoofdmap = join(dirname(fileURLToPath(import.meta.url)), "..");

for (const zip of readdirSync(join(hoofdmap, "apps")).filter((f) => f.endsWith(".zip"))) {
  const app = zip.slice(0, -4);
  const doel = join(hoofdmap, "public", app);
  rmSync(doel, { recursive: true, force: true });
  const bestanden = unzipSync(readFileSync(join(hoofdmap, "apps", zip)));
  if (!bestanden["index.html"]) throw new Error(`apps/${zip}: index.html ontbreekt. Zet de bestanden rechtstreeks in de ZIP, niet in een map.`);
  let aantal = 0;
  for (const [naam, inhoud] of Object.entries(bestanden)) {
    if (naam.endsWith("/")) continue;
    const pad = join(doel, naam);
    if (!pad.startsWith(doel + sep)) throw new Error(`apps/${zip}: ongeldig pad ${naam}`);
    mkdirSync(dirname(pad), { recursive: true });
    writeFileSync(pad, naam === "index.html" ? new TextDecoder().decode(inhoud).replace("</head>", () => teller) : inhoud);
    aantal++;
  }
  console.log(`/${app}/  ${aantal} bestanden`);
}
