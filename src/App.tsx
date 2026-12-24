import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Intro } from "./components/Intro";
import { VakKaart } from "./components/VakKaart";
import { Over } from "./components/Over";
import { Logo } from "./components/Logo";
import { Speler, kanInsluiten } from "./components/Speler";
import { appAnker, link } from "./hulp";
import { vakken } from "./vakken";

const zichtbaar = vakken.filter((vak) => !vak.verborgen);

function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const volg = () => setHash(location.hash);
    addEventListener("hashchange", volg);
    return () => removeEventListener("hashchange", volg);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const inEenTab = kanInsluiten();
  const open = inEenTab
    ? zichtbaar.find((vak) => link(vak.url) && hash === "#" + appAnker(vak.naam))
    : undefined;

  // Na het sluiten van een studieapp: terug naar de kaart waar je was.
  useEffect(() => {
    if (open) scrollTo({ top: 0, behavior: "instant" });
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, [open]);

  if (open) return <Speler vak={open} />;

  return (
    <>
      <Header />
      <main>
        <Intro vakken={zichtbaar} />

        <section id="vakken" className="band py-14 sm:py-20">
          <div className="mx-auto max-w-[1240px]">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Kies je vak</h2>
            <p className="mt-3 max-w-[62ch] text-zacht">
              {inEenTab
                ? "De studieapp opent hier in hetzelfde tabblad. Met de knop StudyHub bovenaan kom je terug bij je vakken."
                : "De studieapp opent in hetzelfde tabblad. Met de terugknop van je browser kom je terug bij je vakken."}
            </p>
            <ul className="mt-9 grid list-none gap-6 p-0 lg:grid-cols-2">
              {zichtbaar.map((vak) => (
                <VakKaart key={vak.naam} vak={vak} inEenTab={inEenTab} />
              ))}
            </ul>
          </div>
        </section>

        <Over vakken={zichtbaar} />
      </main>
      <footer className="band bg-nacht py-8 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <Logo />
          <p className="text-[15px] text-[#c3d0e6]">Gemaakt door Boaz Van Damme</p>
        </div>
      </footer>
    </>
  );
}
