import type { Vak } from "../vakken";

const periode = (vak: Vak) =>
  [vak.jaar && `jaar ${vak.jaar}`, vak.semester && `semester ${vak.semester}`]
    .filter(Boolean)
    .join(", ")
    .replace(/^./, (c) => c.toUpperCase());

export function Over({ vakken }: { vakken: Vak[] }) {
  const metUitleg = vakken.filter((vak) => vak.inhoud);
  return (
    <section id="over" className="band bg-vlak py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Over StudyHub</h2>
            <p className="mt-5 max-w-[58ch] text-lg leading-relaxed">
              Ik ben Boaz Van Damme en ik heb StudyHub en alle studieapps zelf gemaakt. Het is een
              persoonlijk initiatief om studeren gemakkelijker en toegankelijker te maken, voor
              mezelf, vrienden en medestudenten.
            </p>
          </div>
          <div className="self-start rounded-xl bg-tint p-6 sm:p-8">
            <h3 className="text-xl font-semibold tracking-tight">Een aanvulling op je cursus</h3>
            <p className="mt-3 max-w-[58ch] leading-relaxed">
              De studieapps zijn een extra hulpmiddel bij het studeren. Ze vervangen de officiële
              cursussen niet. Twijfel je over iets, dan geldt altijd wat in je cursus staat of wat je
              docent zegt.
            </p>
          </div>
        </div>

        {metUitleg.length > 0 && (
          <>
            <h3 className="mt-14 text-2xl font-semibold tracking-tight">Waar gaat elk vak over?</h3>
            <ul className="mt-6 grid list-none gap-x-16 p-0 md:grid-cols-2">
              {metUitleg.map((vak) => (
                <li key={vak.naam} className="border-t border-lijn py-6">
                  <h4 className="text-lg leading-snug font-semibold">{vak.naam}</h4>
                  {periode(vak) && <p className="mt-0.5 text-[15px] font-medium text-knop">{periode(vak)}</p>}
                  <p className="mt-2.5 max-w-[62ch] leading-relaxed text-zacht">{vak.inhoud}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
