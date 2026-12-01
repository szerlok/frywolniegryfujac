"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { zdjecia } from "@/lib/dane";
import { IkonaStrzalka, IkonaZamknij } from "./Ikony";

export function Galeria() {
  const pasek = useRef<HTMLUListElement>(null);
  const okno = useRef<HTMLDialogElement>(null);
  const dotyk = useRef<number | null>(null);
  const [otwarte, setOtwarte] = useState<number | null>(null);

  const przewin = (kierunek: 1 | -1) => {
    const el = pasek.current;
    if (el) el.scrollBy({ left: kierunek * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const pokaz = (i: number) => setOtwarte((i + zdjecia.length) % zdjecia.length);

  useEffect(() => {
    const d = okno.current;
    if (!d) return;
    if (otwarte !== null && !d.open) d.showModal();
    if (otwarte === null && d.open) d.close();
  }, [otwarte]);

  useEffect(() => {
    if (otwarte === null) return;
    const n = zdjecia.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOtwarte((otwarte + 1) % n);
      if (e.key === "ArrowLeft") setOtwarte((otwarte - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [otwarte]);

  const foto = otwarte !== null ? zdjecia[otwarte] : null;

  return (
    <div className="relative">
      <ul
        ref={pasek}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [mask-image:linear-gradient(to_right,#000_88%,transparent)] [scrollbar-color:var(--color-pomarancz)_transparent] [scrollbar-width:thin]"
      >
        {zdjecia.map((z, i) => (
          <li key={z.src} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => pokaz(i)}
              className="group relative block h-56 overflow-hidden rounded-2xl border-4 border-krem-jasny shadow-[0_10px_22px_rgb(0_0_0/0.4)] md:h-64"
              style={{ aspectRatio: `${Math.min(Math.max(z.w / z.h, 0.75), 1.5)}` }}
              aria-label={`Powiększ zdjęcie: ${z.alt}`}
            >
              <Image
                src={z.src}
                alt={z.alt}
                fill
                sizes="(min-width: 768px) 24rem, 70vw"
                className="foto-vintage object-cover transition-transform duration-500 group-hover:scale-105 group-hover:filter-none"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-end gap-3">
        {([-1, 1] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => przewin(k)}
            aria-label={k === 1 ? "Następne zdjęcia" : "Poprzednie zdjęcia"}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-krem-jasny transition-colors hover:border-pomarancz hover:bg-pomarancz"
          >
            <IkonaStrzalka className={`h-5 w-5 ${k === -1 ? "rotate-180" : ""}`} />
          </button>
        ))}
      </div>

      <dialog
        ref={okno}
        onClose={() => setOtwarte(null)}
        onClick={(e) => e.target === e.currentTarget && setOtwarte(null)}
        onTouchStart={(e) => (dotyk.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (dotyk.current === null || otwarte === null) return;
          const dx = e.changedTouches[0].clientX - dotyk.current;
          if (Math.abs(dx) > 50) pokaz(otwarte + (dx < 0 ? 1 : -1));
          dotyk.current = null;
        }}
        aria-label="Podgląd zdjęcia"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-atrament/90 backdrop:backdrop-blur-sm"
      >
        {foto && otwarte !== null && (
          <div
            className="flex h-full w-full items-center justify-center p-4 md:p-12"
            onClick={(e) => e.target === e.currentTarget && setOtwarte(null)}
          >
            <figure className="relative">
              <Image
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                width={foto.w}
                height={foto.h}
                sizes="90vw"
                className="h-auto max-h-[82dvh] w-auto max-w-full rounded-lg border-4 border-krem-jasny object-contain"
              />
              <figcaption className="mt-3 text-center text-sm text-krem/80">
                {foto.alt} <span className="text-krem/50">· {otwarte + 1}/{zdjecia.length}</span>
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={() => setOtwarte(null)}
              aria-label="Zamknij podgląd"
              className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-krem-jasny text-atrament hover:bg-pomarancz hover:text-krem-jasny"
            >
              <IkonaZamknij className="h-6 w-6" />
            </button>
            {([-1, 1] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => pokaz(otwarte + k)}
                aria-label={k === 1 ? "Następne zdjęcie" : "Poprzednie zdjęcie"}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-krem-jasny/90 text-atrament hover:bg-pomarancz hover:text-krem-jasny md:grid ${
                  k === 1 ? "right-4" : "left-4"
                }`}
              >
                <IkonaStrzalka className={`h-6 w-6 ${k === -1 ? "rotate-180" : ""}`} />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}
