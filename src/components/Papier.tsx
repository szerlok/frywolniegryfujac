import type { CSSProperties, ReactNode } from "react";

const KRAWEDZ = 34;

function losowe(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Kontur rwanego brzegu w układzie 1000 x KRAWEDZ; papier wypełnia część pod linią. */
function sciezka(seed: number, zapas: number) {
  const r = losowe(seed);
  const wlokna = losowe(seed * 7 + 13);
  const pkt: string[] = [];
  let x = 0;
  let y = KRAWEDZ * 0.5;
  while (x <= 1000) {
    y += (r() - 0.5) * 9;
    if (r() < 0.12) y += (r() - 0.5) * 14;
    y = Math.min(KRAWEDZ - 4, Math.max(4, y));
    const odsuniecie = zapas * (0.3 + wlokna() * 1.4);
    pkt.push(`${x.toFixed(1)},${Math.max(0, y - odsuniecie).toFixed(1)}`);
    x += 3 + r() * 9;
  }
  return `M0,${KRAWEDZ} L${pkt.join(" L")} L1000,${KRAWEDZ} Z`;
}

function maska(seed: number, zapas: number, odwroc: boolean) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 ${KRAWEDZ}' preserveAspectRatio='none'><path d='${sciezka(seed, zapas)}' fill='black'${
    odwroc ? ` transform='matrix(1 0 0 -1 0 ${KRAWEDZ})'` : ""
  }/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function stylMaski(seed: number, zapas: number, gora: boolean, dol: boolean): CSSProperties {
  const warstwy: string[] = [];
  const rozmiary: string[] = [];
  const pozycje: string[] = [];
  if (gora) {
    warstwy.push(maska(seed, zapas, false));
    rozmiary.push(`100% ${KRAWEDZ}px`);
    pozycje.push("top");
  }
  warstwy.push("linear-gradient(#000 0 0)");
  rozmiary.push(
    `100% calc(100% - ${(gora ? KRAWEDZ - 1 : 0) + (dol ? KRAWEDZ - 1 : 0)}px)`,
  );
  pozycje.push(gora ? `0 ${KRAWEDZ - 1}px` : "top");
  if (dol) {
    warstwy.push(maska(seed + 101, zapas, true));
    rozmiary.push(`100% ${KRAWEDZ}px`);
    pozycje.push("bottom");
  }
  const maskImage = warstwy.join(", ");
  const maskSize = rozmiary.join(", ");
  const maskPosition = pozycje.join(", ");
  return {
    maskImage,
    maskSize,
    maskPosition,
    maskRepeat: "no-repeat",
    WebkitMaskImage: maskImage,
    WebkitMaskSize: maskSize,
    WebkitMaskPosition: maskPosition,
    WebkitMaskRepeat: "no-repeat",
  };
}

type Props = {
  id?: string;
  seed: number;
  gora?: boolean;
  dol?: boolean;
  className?: string;
  children: ReactNode;
};

/** Kremowa sekcja „z wyrwanej kartki”, nachodząca na sąsiednie granatowe sekcje. */
export function Papier({ id, seed, gora = true, dol = true, className = "", children }: Props) {
  return (
    <div
      className={`relative z-10 drop-shadow-[0_6px_10px_rgb(0_0_0/0.45)] ${gora ? "-mt-8" : ""} ${dol ? "-mb-8" : ""}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-krem-jasny"
        style={stylMaski(seed, 3, gora, dol)}
      />
      <section
        id={id}
        className={`tlo-papier relative ${gora ? "pt-8" : ""} ${dol ? "pb-8" : ""} ${className}`}
        style={stylMaski(seed, 0, gora, dol)}
      >
        {children}
      </section>
    </div>
  );
}
