import type { Vak } from "../vakken";
import { anker, link } from "../hulp";
import { toon, type Stand } from "../voortgang";
import { Tekening } from "./Tekening";

function Voortgang({ vak, stand }: { vak: string; stand?: Stand }) {
  const procent = stand?.procent ?? 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[15px]">
        <span className="text-zacht">{stand ? "Jouw voortgang" : "Nog niet begonnen"}</span>
        {stand && <span className="font-semibold tabular-nums">{toon(procent)}</span>}
      </div>
      <div
        role="progressbar"
        aria-label={`Voortgang ${vak}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.floor(procent)}
        className="mt-2 h-2 overflow-hidden rounded-full bg-tint"
      >
        {stand && <div className="h-full rounded-full bg-accent" style={{ width: `max(8px, ${procent}%)` }} />}
      </div>
    </div>
  );
}

/** Een "brede" kaart vult de hele rij, voor als er een oneven aantal vakken is. */
export function VakKaart({ vak, stand, breed }: { vak: Vak; stand?: Stand; breed?: boolean }) {
  const url = link(vak.url);
  return (
    <li
      id={anker(vak.naam)}
      className={
        "group relative flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-lijn bg-vlak transition duration-300 target:border-knop sm:flex-row " +
        (breed ? "lg:col-span-2 " : "") +
        (url ? "hover:-translate-y-1 hover:shadow-[0_14px_34px_-14px_rgb(21_41_77/.35)]" : "")
      }
    >
      <div className={"grid flex-none place-items-center bg-tint px-6 py-6 sm:w-[36%] sm:px-5 " + (breed ? "lg:w-[17.6%]" : "")}>
        <Tekening
          icoon={vak.icoon}
          className="h-32 w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-auto sm:w-full"
        />
      </div>
      <div className={"flex min-w-0 flex-1 flex-col p-6 " + (breed ? "lg:flex-row lg:items-center lg:gap-12 lg:pr-10" : "")}>
        <div className={"mb-6 " + (breed ? "lg:mb-0 lg:flex-1" : "")}>
          <h3 className="text-[22px] leading-tight font-semibold tracking-tight text-balance">{vak.naam}</h3>
          <p className="mt-2.5 max-w-[62ch] leading-normal text-zacht">{vak.beschrijving}</p>
          <ul className="mt-4 flex list-none flex-wrap gap-2 p-0" aria-label="Studiemodules">
            {vak.modules.map((m) => (
              <li key={m} className="rounded-md bg-grond px-2.5 py-1 text-sm">{m}</li>
            ))}
          </ul>
        </div>
        <div className={"mt-auto " + (breed ? "lg:my-0 lg:w-[34%]" : "")}>
          {url ? (
            <>
              {url.startsWith("/") && <Voortgang vak={vak.naam} stand={stand} />}
              <a
                href={url}
                aria-label={`${stand ? "Ga verder met" : "Open studieapp"} ${vak.naam}`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-knop px-5 font-semibold text-knop-tekst no-underline transition-opacity after:absolute after:inset-0 hover:opacity-90"
              >
                {stand ? "Ga verder" : "Open studieapp"}
                <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
            </>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-lg border border-lijn px-5 font-medium text-zacht">
              Binnenkort beschikbaar
            </span>
          )}
        </div>
      </div>
    </li>
  );
}
