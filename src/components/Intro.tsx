import type { Vak } from "../vakken";
import { anker } from "../hulp";
import type { Stand } from "../voortgang";

/* De boekenstapel groeit vanzelf mee met de vakken (hoogstens 8 boeken). */
const boeken = [
  { bg: "#ffffff", tekst: "#15294d", band: "#ff7a5c", breedte: 80, links: 9 },
  { bg: "#8fb3e2", tekst: "#10203f", band: "#f5f7fb", breedte: 91, links: 3 },
  { bg: "#3c67a8", tekst: "#ffffff", band: "#8fb3e2", breedte: 84, links: 12 },
  { bg: "#d3e0f3", tekst: "#15294d", band: "#3c67a8", breedte: 100, links: 0 },
  { bg: "#6e97cf", tekst: "#0d1b36", band: "#ffffff", breedte: 88, links: 7 },
  { bg: "#f5f7fb", tekst: "#15294d", band: "#6e97cf", breedte: 96, links: 2 },
  { bg: "#8fb3e2", tekst: "#10203f", band: "#ff7a5c", breedte: 92, links: 8 },
  { bg: "#3c67a8", tekst: "#ffffff", band: "#d3e0f3", breedte: 100, links: 4 },
];

function Bureau({ vakken }: { vakken: Vak[] }) {
  return (
    <div className="relative mx-auto h-[430px] w-full max-w-[560px] lg:h-[510px]">
      <svg viewBox="0 0 300 440" className="absolute right-0 bottom-0 h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="licht" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".34" />
            <stop offset="1" stopColor="#fff" stopOpacity=".03" />
          </linearGradient>
          <linearGradient id="kap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff8f74" />
            <stop offset="1" stopColor="#e85f42" />
          </linearGradient>
        </defs>
        <path d="M18 118 104 118 200 440 -190 440Z" fill="url(#licht)" />
        <g fill="none" stroke="#a9bfdf" strokeWidth="8" strokeLinecap="round">
          <path d="M252 424 274 236" />
          <path d="M274 236 78 54" />
        </g>
        <path d="M248 424 270 236" stroke="#dfe9f8" strokeWidth="2" />
        <circle cx="274" cy="236" r="12" fill="#f5f7fb" />
        <circle cx="274" cy="236" r="4.5" fill="#3c67a8" />
        <ellipse cx="61" cy="118" rx="26" ry="11" fill="#fff" />
        <path d="M46 48h32c4 0 7 2 8 6l22 58c1 4-1 6-4 6H18c-3 0-5-2-4-6l24-58c1-4 4-6 8-6Z" fill="url(#kap)" />
        <rect x="50" y="36" width="24" height="14" rx="5" fill="#c94a30" />
        <path d="M208 440c0-12 12-18 44-18s44 6 44 18Z" fill="#dfe9f8" />
        <path d="M252 422c32 0 44 6 44 18h-40c4-8 2-14-4-18Z" fill="#a9bfdf" />
      </svg>
      <ul className="absolute bottom-0 left-0 m-0 flex w-[72%] list-none flex-col p-0" aria-label="Vakken">
        {vakken.slice(0, 8).map((vak, i) => {
          const b = boeken[i % boeken.length];
          return (
            <li key={vak.naam} style={{ width: `${b.breedte * 0.9}%`, marginLeft: `${b.links}%` }}>
              <a
                href={"#" + anker(vak.naam)}
                style={{ background: b.bg, color: b.tekst }}
                className="relative flex min-h-9 items-center overflow-hidden rounded-[5px] py-1.5 pr-3 pl-9 text-[14px] leading-tight font-semibold no-underline shadow-[inset_0_-7px_0_rgb(13_27_54/.13),inset_0_2px_0_rgb(255_255_255/.35)] transition-transform duration-300 ease-out hover:-translate-x-2 lg:min-h-[44px] lg:pl-12 lg:text-[17px]"
              >
                <span
                  aria-hidden="true"
                  style={{ background: b.band }}
                  className="absolute inset-y-0 left-3.5 w-2 lg:left-5 lg:w-2.5"
                />
                {vak.naam}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Intro({ vakken, voortgang }: { vakken: Vak[]; voortgang: Record<string, Stand> }) {
  // Het vak waar deze bezoeker het laatst aan werkte.
  const laatst = vakken
    .filter((vak) => voortgang[vak.url]?.laatst)
    .sort((a, b) => voortgang[b.url].laatst - voortgang[a.url].laatst)[0];
  return (
    <section id="home" className="band scroll-mt-20 overflow-x-clip bg-nacht text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-x-12 gap-y-6 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-12">
        <div className="md:pb-14">
          <h1 className="text-[clamp(2.4rem,5.2vw,3.5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            Welkom bij StudyHub
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-[#d0dcf0]">
            Een centrale plek om te leren, te oefenen en je voor te bereiden op examens.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#vakken"
            className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-semibold text-[#15294d] no-underline transition-colors hover:bg-[#d3e0f3]"
          >
            Bekijk alle vakken
          </a>
          {laatst && (
            <a
              href={laatst.url}
              className="inline-flex min-h-12 items-center rounded-lg border border-white/35 px-6 py-2.5 leading-snug font-semibold text-white no-underline transition-colors hover:bg-white/10"
            >
              Verder met {laatst.naam}
            </a>
          )}
          </div>
        </div>
        <Bureau vakken={vakken} />
      </div>
      {/* Bureaublad over de volledige breedte */}
      <div className="-mx-[max(5vw,16px)] h-4 bg-[#8fb3e2]" aria-hidden="true" />
    </section>
  );
}
