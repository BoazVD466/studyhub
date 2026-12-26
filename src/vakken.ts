import type { IcoonNaam } from "./components/Tekening";

/* ════════════════════════════════════════════════════════════════
   ALLE VAKKEN VAN STUDYHUB
   Dit is het enige bestand dat je moet aanpassen.

   Nieuw vak?      Kopieer een blok van { tot en met }, en pas het aan.
   Studieapp?      De apps zitten als ZIP in de map "apps" (niet uitpakken).
                   apps/sterkteleer.zip  ->  url: "/sterkteleer/"
                   Een gewone link (https://...) mag ook.
   Geen link?      Laat url leeg (""): de kaart toont dan "Binnenkort".
   Verbergen?      Zet verborgen: true. Terug tonen: false.
   Over StudyHub?  inhoud, jaar en semester verschijnen daar per vak.
   Volgorde?       De volgorde hier is de volgorde op de website.

   Beschikbare iconen:
   "pv-diagram"  "balk"   "chip"        "regelkaart"
   "sensor"      "motor"  "schakeling"  "tandwiel"
   "code"        "boek"   "formule"     "kolf"
   "schema"
   ════════════════════════════════════════════════════════════════ */

export type Vak = {
  naam: string;
  beschrijving: string;
  /** Waar het vak over gaat. Verschijnt bij "Over StudyHub". */
  inhoud?: string;
  jaar?: number;
  semester?: number;
  icoon: IcoonNaam;
  modules: string[];
  url: string;
  verborgen?: boolean;
};

export const vakken: Vak[] = [
  {
    naam: "Thermodynamica",
    beschrijving: "Begrijp de kringprocessen, lees de diagrammen en reken de oefeningen stap voor stap na.",
    inhoud: "Over energie en warmte: de hoofdwetten, toestandsveranderingen van gassen, vochtige lucht en warmtestromen. Daarna komen de kringprocessen van motoren, verbranding, de koelcyclus en de warmtepomp.",
    jaar: 2,
    semester: 1,
    icoon: "pv-diagram",
    modules: ["Theorie", "Diagrammen en schema's", "Formules", "Oefeningen"],
    url: "/thermodynamica/",
    verborgen: false,
  },
  {
    naam: "Sterkteleer",
    beschrijving: "Van theorievraag tot volledig vraagstuk, met de formules bij de hand en training voor het examen.",
    inhoud: "Over de vraag of een onderdeel sterk genoeg is. Je berekent spanningen en vervormingen bij trek, druk, afschuiving, buiging, torsie en knik, en bij combinaties daarvan.",
    jaar: 2,
    semester: 1,
    icoon: "balk",
    modules: ["Theorievragen", "Formules", "Vraagstukken", "Examentraining"],
    url: "/sterkteleer/",
    verborgen: false,
  },
  {
    naam: "Microcontrollers",
    beschrijving: "Herhaal de begrippen met flashcards, oefen op code en test of je de leerstof beheerst.",
    inhoud: "Over het programmeren en aansluiten van een Arduino: in- en uitgangen, seriële communicatie, interrupts en eigen bibliotheken. Je stuurt ook encoders, servo's, stappenmotoren en een lcd aan.",
    jaar: 2,
    semester: 1,
    icoon: "chip",
    modules: ["Flashcards", "Open theorievragen", "Codevragen", "Zelftoetsen"],
    url: "/microcontrollers/",
    verborgen: false,
  },
  {
    naam: "Integrale Kwaliteitszorg (IKZ)",
    beschrijving: "Leer de begrippen kennen en controleer jezelf met meerkeuzevragen en open vragen.",
    inhoud: "Over kwaliteit in een bedrijf: kwaliteitskosten, normen, risicoanalyse, lean en six sigma. In het rekendeel werk je met de normale verdeling, controlekaarten en procesgeschiktheid (Cp en Cpk).",
    jaar: 2,
    semester: 1,
    icoon: "regelkaart",
    modules: ["Begrippen", "Meerkeuzevragen", "Open vragen"],
    url: "/kwaliteitszorg/",
    verborgen: false,
  },
  {
    naam: "Industriële sensoren",
    beschrijving: "Leer hoe elke sensor werkt met flashcards en figuren, en test jezelf met open vragen en een proefexamen.",
    inhoud: "Over hoe sensoren meten: debiet, kracht, druk, temperatuur, licht, positie en niveau. Ook signaalverwerking, ontstoring, intelligente sensoren en beeldherkenning komen aan bod.",
    jaar: 2,
    semester: 1,
    icoon: "sensor",
    modules: ["Flashcards", "Open vragen", "Examenmodus"],
    url: "/sensoren/",
    verborgen: false,
  },
  {
    naam: "Elektronica",
    beschrijving: "Leer elke schakeling herkennen en berekenen, met theorie, figuren, oefeningen en een proefexamen.",
    inhoud: "Over schakelingen met de opamp: versterkers, comparator, integrator en differentiator. Daarna komen de transistor, de mosfet, de IGBT, de thyristor en de triac als elektronische schakelaar.",
    jaar: 2,
    semester: 1,
    icoon: "schakeling",
    modules: ["Theorie", "Open vragen", "Oefeningen", "Formules", "Examen"],
    url: "/elektronica/",
    verborgen: false,
  },
  {
    naam: "Elektriciteit toepassingen",
    beschrijving: "Van driefasennet tot kabelkeuze: vul schema's aan, reken oefeningen uit en maak een proefexamen.",
    inhoud: "Over driefasennetten, transformatoren, synchrone generatoren en asynchrone motoren. In het laatste deel bereken je welke kabel en welke beveiliging een installatie nodig heeft.",
    jaar: 2,
    semester: 1,
    icoon: "motor",
    modules: ["Theorie", "Schema's", "Oefeningen", "Formules", "Examen"],
    url: "/elektriciteit/",
    verborgen: false,
  },
  {
    naam: "CAD elektriciteit",
    beschrijving: "Leer een volledig elektrisch schema tekenen in EPLAN: kies de onderdelen, bouw de kring op en zoek de fouten.",
    inhoud: "Over elektrische schema's tekenen met EPLAN: vermogenkring, stuurkring, veiligheidsrelais, softstarter en frequentieregelaar. Je kiest zelf de componenten en maakt het schema af met codes, kabels en een artikellijst.",
    jaar: 2,
    semester: 1,
    icoon: "schema",
    modules: ["Componenten", "Schema's opbouwen", "EPLAN", "Fouten zoeken", "Examen"],
    url: "/cad-elektriciteit/",
    verborgen: false,
  },
];
