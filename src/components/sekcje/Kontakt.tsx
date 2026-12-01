import Image from "next/image";
import { kontakt } from "@/lib/dane";
import { IkonaGlobus, IkonaMail, IkonaTelefon, IkonaYoutube } from "../Ikony";
import { Papier } from "../Papier";
import { Reveal } from "../Reveal";
import { Tytul } from "../Tytul";

const pozycje = [
  { Ikona: IkonaMail, tekst: kontakt.email, href: `mailto:${kontakt.email}` },
  { Ikona: IkonaTelefon, tekst: kontakt.telefon, href: kontakt.telefonHref },
  { Ikona: IkonaGlobus, tekst: kontakt.www, href: kontakt.url },
  { Ikona: IkonaYoutube, tekst: "YouTube – nasze nagrania", href: kontakt.youtube, zewn: true },
];

export function Kontakt() {
  return (
    <>
      <Papier id="kontakt" seed={47}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-0">
          <Reveal className="lg:pr-12">
            <Tytul>Kontakt</Tytul>
            <ul className="mt-8 space-y-4">
              {pozycje.map(({ Ikona, tekst, href, zewn }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(zewn ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group inline-flex items-center gap-4 text-lg font-semibold break-all"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-atrament transition-colors group-hover:border-pomarancz group-hover:bg-pomarancz group-hover:text-krem-jasny">
                      <Ikona className="h-5 w-5" />
                    </span>
                    <span className="underline-offset-4 group-hover:underline">{tekst}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            opoznienie={150}
            className="flex flex-col items-center border-atrament/25 text-center lg:border-l lg:pl-12"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Image
                src="/img/logo-ciemne.png"
                alt="Frywolnie Gryfując"
                width={640}
                height={416}
                className="h-auto w-56 md:w-64"
              />
              <span
                aria-hidden
                className="hidden h-24 w-1.5 rotate-[20deg] bg-pomarancz sm:block"
              />
              <p className="font-display text-3xl leading-none uppercase md:text-4xl">
                Witkowski
                <br />& Copik
              </p>
            </div>
            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 font-naglowek text-xl font-semibold tracking-[0.3em] uppercase">
              Blues <span className="text-pomarancz">•</span> Funk{" "}
              <span className="text-pomarancz">•</span> Rock&apos;n&apos;roll
            </p>
          </Reveal>
        </div>
      </Papier>

      <footer className="tlo-granat pt-14 pb-8 text-center text-sm text-krem/60">
        <p>
          © Frywolnie Gryfując · Dominik Witkowski &amp; Marcin Copik · Dwuosobowa Orkiestra
          Funkowo-Bluesowa
        </p>
      </footer>
    </>
  );
}
