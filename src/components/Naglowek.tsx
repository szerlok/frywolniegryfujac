"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { kontakt, nawigacja } from "@/lib/dane";
import { IkonaMenu, IkonaYoutube, IkonaZamknij } from "./Ikony";

export function Naglowek() {
  const [przewiniete, setPrzewiniete] = useState(false);
  const [otwarte, setOtwarte] = useState(false);

  useEffect(() => {
    const onScroll = () => setPrzewiniete(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!otwarte) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOtwarte(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [otwarte]);

  const tlo = przewiniete || otwarte;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        tlo ? "bg-granat-ciemny/95 py-2 shadow-lg shadow-black/30 backdrop-blur" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5">
        <a href="#start" aria-label="Frywolnie Gryfując – strona główna" className="shrink-0">
          <Image
            src="/img/logo-jasne.png"
            alt="Frywolnie Gryfując"
            width={640}
            height={416}
            preload
            className={`h-auto transition-[width] duration-300 ${tlo ? "w-28" : "w-36 md:w-44"}`}
          />
        </a>

        <nav aria-label="Główna" className="hidden lg:block">
          <ul className="flex items-center gap-7 font-naglowek text-[0.95rem] font-semibold tracking-wider uppercase">
            {nawigacja.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-pomarancz after:transition-transform hover:after:scale-x-100"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={kontakt.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kanał YouTube"
                className="block transition-colors hover:text-pomarancz"
              >
                <IkonaYoutube className="h-6 w-6" />
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 lg:hidden"
          aria-expanded={otwarte}
          aria-controls="menu-mobilne"
          aria-label={otwarte ? "Zamknij menu" : "Otwórz menu"}
          onClick={() => setOtwarte((o) => !o)}
        >
          {otwarte ? <IkonaZamknij className="h-7 w-7" /> : <IkonaMenu className="h-7 w-7" />}
        </button>
      </div>

      <nav
        id="menu-mobilne"
        aria-label="Mobilna"
        inert={!otwarte}
        className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${
          otwarte ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="overflow-hidden px-5 font-naglowek text-xl font-semibold tracking-wider uppercase">
          {nawigacja.map((n) => (
            <li key={n.href} className="border-b border-krem/10 last:border-0">
              <a href={n.href} className="block py-3" onClick={() => setOtwarte(false)}>
                {n.label}
              </a>
            </li>
          ))}
          <li className="py-3">
            <a
              href={kontakt.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-pomarancz"
            >
              <IkonaYoutube className="h-6 w-6" /> YouTube
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
