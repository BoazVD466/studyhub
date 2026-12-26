import type { ReactNode } from "react";

/* Technische tekeningen voor de vakkaarten, elk op een veld van 160 x 120.
   Een icoon toevoegen: zet hieronder een nieuwe regel met een eigen naam. */

const V = "var(--c-vulling)";
const A = "var(--c-accent)";
const W = "var(--c-vlak)";
const tanden = Array.from({ length: 10 }, (_, i) => i * 36);
const pinnen = [40, 53, 66, 79];

const tekeningen = {
  "pv-diagram": (
    <>
      <path d="M128 92C92 90 62 84 50 62V20C60 52 90 66 128 70Z" fill={V} />
      <path d="M24 12V106H148M19 18l5-7 5 7M142 101l7 5-7 5" />
      <circle cx="50" cy="20" r="5" fill={A} stroke="none" />
      <circle cx="50" cy="62" r="3.5" fill={W} /><circle cx="128" cy="70" r="3.5" fill={W} /><circle cx="128" cy="92" r="3.5" fill={W} />
    </>
  ),
  balk: (
    <>
      <path d="M34 82 80 110 126 82Z" fill={V} />
      <rect x="18" y="42" width="124" height="13" rx="1.5" fill={W} />
      <path d="M34 55l-8 13h16zM126 55l-8 13h16z" fill={W} />
      <path d="M80 10V38M73 30l7 9 7-9" stroke={A} strokeWidth="3.5" />
    </>
  ),
  chip: (
    <>
      {pinnen.map((p) => (
        <path key={p} d={`M32 ${p}h16M112 ${p}h16M${p + 20.5} 12v16M${p + 20.5} 92v16`} />
      ))}
      <rect x="48" y="28" width="64" height="64" rx="5" fill={V} />
      <path d="M58 70h9V50h13v20h13V50h9" fill="none" stroke={W} strokeWidth="3.5" />
      <circle cx="58" cy="38" r="3.5" fill={A} stroke="none" />
    </>
  ),
  regelkaart: (
    <>
      <rect x="22" y="34" width="124" height="52" fill={V} stroke="none" opacity=".55" />
      <path d="M22 34H146M22 86H146" strokeDasharray="5 5" />
      <path d="M22 60H146" strokeWidth="1.5" />
      <path d="M22 10V110" />
      <path d="M32 66 50 50 68 72 86 56 104 18 122 64 140 52" fill="none" />
      {[[32, 66], [50, 50], [68, 72], [86, 56], [122, 64], [140, 52]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill={W} />
      ))}
      <circle cx="104" cy="18" r="5.5" fill={A} stroke="none" />
    </>
  ),
  sensor: (
    <>
      <path d="M8 60H24" />
      <rect x="24" y="42" width="54" height="36" rx="3" fill={V} />
      <path d="M40 42v36M48 42v36M56 42v36" strokeWidth="1.5" />
      <rect x="78" y="46" width="9" height="28" rx="2" fill={W} />
      <path d="M97 50q7 10 0 20M106 44q11 16 0 32" stroke={A} strokeWidth="3" fill="none" />
      <rect x="126" y="28" width="16" height="64" rx="2" fill={W} />
    </>
  ),
  motor: (
    <>
      <rect x="28" y="30" width="78" height="56" rx="6" fill={V} />
      <path d="M44 42h46M44 53h46M44 64h46M44 75h46" strokeWidth="1.5" />
      <path d="M40 86v14M94 86v14M30 100h74" />
      <rect x="54" y="18" width="26" height="12" rx="2" fill={W} />
      <rect x="106" y="52" width="26" height="12" fill={W} />
      <path d="M142 38q12 20 0 40M137 72l5 7 7-4" stroke={A} strokeWidth="3" fill="none" />
    </>
  ),
  schakeling: (
    <>
      <path d="M30 48V24H52M108 24h22v26M130 74v24H30V60" fill="none" />
      <rect x="52" y="14" width="56" height="20" rx="1.5" fill={V} />
      <path d="M16 48h28M23 60h14" />
      <circle cx="130" cy="62" r="12" fill={W} />
      <path d="M121.5 53.5l17 17M138.5 53.5l-17 17" strokeWidth="2" />
      <circle cx="80" cy="98" r="5" fill={A} stroke="none" />
    </>
  ),
  schema: (
    <>
      <rect x="18" y="12" width="124" height="96" rx="4" fill={W} />
      <path d="M92 108V94H142V104a4 4 0 0 1-4 4Z" fill={V} />
      <path d="M30 26H130M30 82H84" strokeWidth="1.5" />
      <path d="M52 26V38M42 38l10 18M52 56v6M52 76v6" fill="none" />
      <rect x="40" y="62" width="24" height="14" fill={V} />
      <path d="M84 26V38M74 38l10 18M84 56V82" fill="none" />
      <path d="M110 26V46M110 74v8H84" fill="none" />
      <circle cx="110" cy="60" r="14" fill={V} />
      <path d="M100 50l20 20M120 50l-20 20" strokeWidth="2" />
      <circle cx="52" cy="26" r="4.5" fill={A} stroke="none" /><circle cx="84" cy="26" r="4.5" fill={A} stroke="none" /><circle cx="110" cy="26" r="4.5" fill={A} stroke="none" />
    </>
  ),
  tandwiel: (
    <>
      {tanden.map((h) => (
        <rect key={h} x="73" y="11" width="14" height="18" rx="2" fill={V} transform={`rotate(${h} 80 60)`} />
      ))}
      <circle cx="80" cy="60" r="35" fill={V} />
      <circle cx="80" cy="60" r="20" fill={W} />
      <circle cx="80" cy="60" r="6" fill={A} stroke="none" />
    </>
  ),
  code: (
    <>
      <rect x="20" y="16" width="120" height="88" rx="6" fill={W} />
      <path d="M20 36V22a6 6 0 0 1 6-6h108a6 6 0 0 1 6 6v14Z" fill={V} />
      <circle cx="31" cy="26" r="3" fill={A} stroke="none" />
      <path d="M60 54 44 70l16 16M100 54l16 16-16 16" fill="none" />
      <path d="M86 50 74 90" stroke={A} strokeWidth="3" />
    </>
  ),
  boek: (
    <>
      <path d="M80 32C64 20 42 18 20 22v72c22-4 44-2 60 10 16-12 38-14 60-10V22c-22-4-44-2-60 10Z" fill={W} />
      <path d="M80 32C64 20 42 18 20 22v72c22-4 44-2 60 10Z" fill={V} />
      <path d="M94 46c10-6 22-8 34-8M94 60c10-6 22-8 34-8M94 74c10-6 22-8 34-8" strokeWidth="1.5" fill="none" />
      <path d="M42 19v34l7-6 7 7V20" fill={A} stroke="none" />
    </>
  ),
  formule: (
    <>
      <rect x="20" y="16" width="120" height="88" rx="6" fill={V} />
      <path d="M34 64h8l10 24 14-54h56" fill="none" strokeWidth="3.5" stroke={W} />
      <path d="M76 52l18 28M94 52 76 80M108 80V54M101 60l7-7" fill="none" />
      <circle cx="124" cy="78" r="4" fill={A} stroke="none" />
    </>
  ),
  kolf: (
    <>
      <path d="M68 14v32L38 96a7 7 0 0 0 6 10h72a7 7 0 0 0 6-10L92 46V14" fill={W} />
      <path d="M55 68h50l17 28a7 7 0 0 1-6 10H44a7 7 0 0 1-6-10Z" fill={V} />
      <path d="M62 14h36" />
      <circle cx="72" cy="86" r="5" fill={A} stroke="none" /><circle cx="90" cy="80" r="3.5" fill={W} stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IcoonNaam = keyof typeof tekeningen;

export function Tekening({ icoon, className }: { icoon: IcoonNaam; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      className={className}
      fill="none"
      stroke="var(--c-inkt)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {tekeningen[icoon] ?? tekeningen.boek}
    </svg>
  );
}
