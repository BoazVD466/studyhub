import { useEffect } from "react";
import { Header } from "./components/Header";
import { Intro } from "./components/Intro";
import { VakKaart } from "./components/VakKaart";
import { Over } from "./components/Over";
import { Logo } from "./components/Logo";
import { vakken } from "./vakken";
import { useVoortgang } from "./voortgang";

const zichtbaar = vakken.filter((vak) => !vak.verborgen);

export default function App() {
  const voortgang = useVoortgang();

  // Komt iemand binnen op bv. /#vakken, ga dan meteen naar dat stuk.
  useEffect(() => {
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Header />
      <main>
        <Intro vakken={zichtbaar} voortgang={voortgang} />

        <section id="vakken" className="band py-14 sm:py-20">
          <div className="mx-auto max-w-[1240px]">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Kies je vak</h2>
            <p className="mt-3 max-w-[62ch] text-zacht">
              Je voortgang blijft bewaard in deze browser, je hebt geen account nodig. Via het logo bovenaan elke studieapp kom je altijd weer hier.
            </p>
            <ul className="mt-9 grid list-none gap-6 p-0 lg:grid-cols-2">
              {zichtbaar.map((vak, i) => (
                <VakKaart
                  key={vak.naam}
                  vak={vak}
                  stand={voortgang[vak.url]}
                  breed={i === zichtbaar.length - 1 && i % 2 === 0}
                />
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
