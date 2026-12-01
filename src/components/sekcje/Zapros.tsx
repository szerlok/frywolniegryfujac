import Image from "next/image";
import { kontakt, zapytanieMailto } from "@/lib/dane";
import { IkonaKalendarz, IkonaTelefon } from "../Ikony";
import { Papier } from "../Papier";
import { Reveal } from "../Reveal";
import { Tytul } from "../Tytul";

export function Zapros() {
  return (
    <Papier id="zapros-nas" seed={29}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1.05fr_1.15fr_0.85fr] lg:gap-0">
        <Reveal className="lg:pr-8">
          <Tytul maly className="whitespace-nowrap">
            Zaproś nas
            <br />
            do domu
          </Tytul>
        </Reveal>

        <Reveal opoznienie={120} className="border-atrament/25 lg:border-l lg:px-10">
          <p className="font-sans text-2xl leading-tight font-extrabold">
            Zaproś Frywolnie Gryfując do swojego domu!
          </p>
          <p className="mt-4 text-[1.05rem] leading-relaxed">
            Intymne, żywe spotkania z muzyką – koncerty domowe, prywatne wydarzenia i kameralne
            występy w wyjątkowej atmosferze. Bez pośredników – skontaktuj się z nami bezpośrednio
            i ustal szczegóły.
          </p>
          <p className="mt-4 font-naglowek text-lg font-semibold tracking-wide text-pomarancz-ciemny uppercase italic">
            Wpadamy na chatę i gramy frywolnie gryfując…
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={zapytanieMailto} className="przycisk przycisk-pomarancz">
              <IkonaKalendarz className="h-5 w-5" /> Zapytaj o termin
            </a>
            <a href={kontakt.telefonHref} className="przycisk przycisk-obrys text-atrament hover:bg-atrament hover:text-krem-jasny">
              <IkonaTelefon className="h-5 w-5" /> {kontakt.telefon}
            </a>
          </div>
        </Reveal>

        <Reveal opoznienie={240} className="lg:pl-6">
          <figure className="relative mx-auto max-w-xs rotate-2 bg-krem-jasny p-3 pb-12 shadow-[0_10px_25px_rgb(60_35_15/0.35)] transition-transform duration-500 hover:rotate-0">
            <span
              aria-hidden
              className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 bg-krem-ciemny/70 shadow-sm"
            />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/img/dom.jpg"
                alt="Marcin Copik i Dominik Witkowski grają w domowym salonie"
                fill
                sizes="20rem"
                className="foto-vintage object-cover hover:filter-none"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgb(40_20_5/0.55)]"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-naglowek text-sm font-semibold tracking-[0.2em] text-sepia uppercase">
              Koncert w Twoim salonie
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Papier>
  );
}
