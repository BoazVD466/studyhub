/** Maakt van een vaknaam een ankernaam, bv. "Industriële sensoren" -> "vak-industriele-sensoren". */
export const anker = (naam: string) =>
  "vak-" +
  naam
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Adres van een studieapp binnen StudyHub, bv. "#app-sterkteleer". */
export const appAnker = (naam: string) => anker(naam).replace(/^vak-/, "app-");

/** Vergeten https:// wordt vanzelf aangevuld. Een lege link blijft leeg. */
export const link = (url: string) => {
  const u = url.trim();
  return !u || /^https?:\/\//i.test(u) ? u : "https://" + u;
};
