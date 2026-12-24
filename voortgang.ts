import { useEffect, useState } from "react";

/* De studieapps bewaren zelf hun voortgang in de browser van de bezoeker
   (localStorage "studyhub-voortgang"). De startpagina leest die enkel. */
export type Stand = { procent: number; laatst: number };

function lees(): Record<string, Stand> {
  const uit: Record<string, Stand> = {};
  try {
    const bewaard = JSON.parse(localStorage.getItem("studyhub-voortgang") ?? "{}") as Record<string, { p?: number; t?: number }>;
    for (const [app, s] of Object.entries(bewaard)) {
      uit[`/${app}/`] = { procent: Math.min(100, Math.max(0, Number(s?.p) || 0)), laatst: Number(s?.t) || 0 };
    }
  } catch {
    // Geen opslag beschikbaar: dan tonen we gewoon geen voortgang.
  }
  return uit;
}

/** Voortgang per url, ververst als je terugkomt uit een studieapp. */
export function useVoortgang() {
  const [stand, zet] = useState(lees);
  useEffect(() => {
    const ververs = () => zet(lees());
    const momenten = ["pageshow", "focus", "storage"];
    momenten.forEach((m) => addEventListener(m, ververs));
    return () => momenten.forEach((m) => removeEventListener(m, ververs));
  }, []);
  return stand;
}

/** Zelfde afronding als in de studieapps. 100 % staat er pas als alles gekend is. */
export const toon = (procent: number) =>
  (procent > 0 && procent < 1 ? "< 1" : procent > 99 && procent < 100 ? "99" : String(Math.round(procent))) + " %";
