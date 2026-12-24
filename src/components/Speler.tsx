import { useEffect, useRef, useState } from "react";
import type { Vak } from "../vakken";
import { anker, link } from "../hulp";

/* Toont een studieapp binnen StudyHub zelf. Dat werkt wanneer StudyHub als
   Claude Artifact draait. Elders (bv. Vercel) opent de app via haar gewone link. */

type Weergave = { status: string; remove(): void; onStatus(f: (s: { status: string }) => void): void };
type Insluiter = {
  render?(el: HTMLElement, oproep: { server: string; tool: string; input: { slug: string } }): Promise<Weergave>;
};
declare global {
  interface Window {
    claude?: { use?(naam: string): Promise<Insluiter | null> };
  }
}

export const kanInsluiten = () => typeof window.claude?.use === "function";

export function Speler({ vak }: { vak: Vak }) {
  const plek = useRef<HTMLDivElement>(null);
  const [mislukt, setMislukt] = useState(false);
  const url = link(vak.url);

  useEffect(() => {
    let gestopt = false;
    let weergave: Weergave | undefined;
    const el = document.createElement("div");
    el.title = vak.naam;
    el.style.height = "100%";
    plek.current!.append(el);
    setMislukt(false);

    const volg = (status: string) => {
      if (!gestopt) setMislukt(status === "blocked" || status === "fallback");
    };
    (async () => {
      try {
        const insluiter = await window.claude?.use?.("embed");
        if (gestopt) return;
        if (!insluiter?.render) return setMislukt(true);
        weergave = await insluiter.render(el, {
          server: "Artifacts",
          tool: "render_artifact",
          input: { slug: url },
        });
        if (gestopt) return weergave.remove();
        volg(weergave.status);
        weergave.onStatus((s) => volg(s.status));
      } catch {
        if (!gestopt) setMislukt(true);
      }
    })();

    return () => {
      gestopt = true;
      weergave?.remove();
      el.remove();
    };
  }, [url, vak.naam]);

  return (
    <div className="flex h-dvh flex-col bg-grond">
      <header className="band flex-none bg-nacht text-white">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 sm:gap-5">
          <a
            href={"#" + anker(vak.naam)}
            className="inline-flex min-h-11 flex-none items-center gap-2 rounded-lg bg-white px-4 font-semibold text-[#15294d] no-underline transition-colors hover:bg-[#d3e0f3]"
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" />
            </svg>
            StudyHub
          </a>
          <h1 className="min-w-0 flex-1 truncate text-lg font-semibold">{vak.naam}</h1>
          <a
            href={url}
            target="_blank"
            rel="noopener"
            className="hidden min-h-11 flex-none items-center rounded-md px-3 text-[15px] text-[#d5dff0] no-underline hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Open apart
          </a>
        </div>
      </header>
      {mislukt && (
        <div className="band py-14 text-center">
          <p className="text-lg">Deze studieapp kan hier niet getoond worden.</p>
          <a
            href={url}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-knop px-5 font-semibold text-knop-tekst no-underline"
          >
            Open ze rechtstreeks
          </a>
        </div>
      )}
      <div ref={plek} className={mislukt ? "hidden" : "min-h-0 flex-1"} />
    </div>
  );
}
