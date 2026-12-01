"use client";

import Image from "next/image";
import { useState } from "react";
import { filmy, miniaturaFilmu } from "@/lib/dane";
import { IkonaPlay } from "./Ikony";

export function Odtwarzacz() {
  const [aktywny, setAktywny] = useState(0);
  const [gra, setGra] = useState(false);
  const film = filmy[aktywny];

  const wybierz = (i: number) => {
    setAktywny(i);
    setGra(true);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_15rem]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-2xl border-4 border-krem-jasny bg-atrament shadow-[0_14px_30px_rgb(0_0_0/0.45)]">
          {gra ? (
            <iframe
              key={film.id}
              src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
              title={`${film.tytul} – ${film.opis}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setGra(true)}
              className="group absolute inset-0 block h-full w-full"
              aria-label={`Odtwórz: ${film.tytul}`}
            >
              <Image
                src={miniaturaFilmu(film)}
                alt=""
                fill
                sizes="(min-width: 1024px) 50rem, 100vw"
                className="foto-vintage object-cover group-hover:filter-none"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-atrament/80 via-transparent to-transparent" />
              <span className="absolute top-1/2 left-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-krem-jasny bg-atrament/40 text-krem-jasny backdrop-blur-sm transition-transform group-hover:scale-110 group-hover:bg-pomarancz">
                <IkonaPlay className="ml-1 h-9 w-9" />
              </span>
              <span className="absolute bottom-4 left-5 text-left">
                <span className="block font-naglowek text-3xl font-bold tracking-wide uppercase">
                  {film.tytul}
                </span>
                <span className="text-sm text-krem/80">{film.opis}</span>
              </span>
            </button>
          )}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:content-start">
        {filmy.map((f, i) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => wybierz(i)}
              aria-current={i === aktywny ? "true" : undefined}
              className={`group flex w-full flex-col gap-2 rounded-xl p-1.5 text-left transition-colors lg:flex-row lg:items-center ${
                i === aktywny ? "bg-krem-jasny/15" : "hover:bg-krem-jasny/10"
              }`}
            >
              <span
                className={`relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg border-2 lg:w-24 ${
                  i === aktywny ? "border-pomarancz" : "border-krem-jasny/70"
                }`}
              >
                <Image
                  src={miniaturaFilmu(f)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 6rem, 33vw"
                  className="foto-vintage object-cover group-hover:filter-none"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-krem-jasny bg-atrament/50">
                    <IkonaPlay className="ml-0.5 h-3 w-3" />
                  </span>
                </span>
              </span>
              <span className="min-w-0">
                <span className="block font-naglowek text-base leading-tight font-semibold tracking-wide uppercase">
                  {f.tytul}
                </span>
                <span className="block truncate text-xs text-krem/70">{f.opis}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
