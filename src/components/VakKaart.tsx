import type { Vak } from "../vakken";
import { anker, appAnker, link } from "../hulp";
import { Tekening } from "./Tekening";

export function VakKaart({ vak, inEenTab }: { vak: Vak; inEenTab: boolean }) {
  const url = link(vak.url);
  return (
    <li
      id={anker(vak.naam)}
      className={
        "group relative flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-lijn bg-vlak transition duration-300 target:border-knop sm:flex-row " +
        (url ? "hover:-translate-y-1 hover:shadow-[0_14px_34px_-14px_rgb(21_41_77/.35)]" : "")
      }
    >
      <div className="grid flex-none place-items-center bg-tint px-6 py-6 sm:w-[36%] sm:px-5">
        <Tekening
          icoon={vak.icoon}
          className="h-32 w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-auto sm:w-full"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <h3 className="text-[22px] leading-tight font-semibold tracking-tight text-balance">{vak.naam}</h3>
        <p className="mt-2.5 leading-normal text-zacht">{vak.beschrijving}</p>
        <ul className="mt-4 mb-6 flex list-none flex-wrap gap-2 p-0" aria-label="Studiemodules">
          {vak.modules.map((m) => (
            <li key={m} className="rounded-md bg-grond px-2.5 py-1 text-sm">{m}</li>
          ))}
        </ul>
        <div className="mt-auto">
          {url ? (
            <a
              href={inEenTab ? "#" + appAnker(vak.naam) : url}
              aria-label={`Open studieapp ${vak.naam}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-knop px-5 font-semibold text-knop-tekst no-underline transition-opacity after:absolute after:inset-0 hover:opacity-90"
            >
              Open studieapp
              <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
              </svg>
            </a>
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
