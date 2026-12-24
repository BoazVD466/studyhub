/** Maakt van een vaknaam een ankernaam, bv. "Industriële sensoren" -> "vak-industriele-sensoren". */
export const anker = (naam: string) =>
  "vak-" +
  naam
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Een pad op deze website ("/sterkteleer/") blijft zoals het is. Bij een andere link wordt een vergeten https:// aangevuld. */
export const link = (url: string) => {
  const u = url.trim();
  return !u || /^(https?:\/\/|\/)/i.test(u) ? u : "https://" + u;
};
