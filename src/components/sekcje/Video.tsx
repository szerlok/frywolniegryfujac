import { kontakt } from "@/lib/dane";
import { IkonaStrzalka, IkonaYoutube } from "../Ikony";
import { Odtwarzacz } from "../Odtwarzacz";
import { Reveal } from "../Reveal";
import { Tytul } from "../Tytul";

export function Video() {
  return (
    <section id="video" className="tlo-granat relative py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[17rem_1fr] lg:gap-0">
        <Reveal className="lg:border-r lg:border-krem/25 lg:pr-10">
          <Tytul className="text-krem-jasny">Video</Tytul>
          <p className="mt-6 text-lg leading-relaxed text-krem/85">
            Zobacz nasze występy, nagrania i kulisy koncertów.
          </p>
          <a
            href={kontakt.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 font-naglowek font-semibold tracking-wider text-pomarancz uppercase"
          >
            <IkonaYoutube className="h-6 w-6" />
            Wszystkie filmy
            <IkonaStrzalka className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
        <Reveal opoznienie={150} className="lg:pl-10">
          <Odtwarzacz />
        </Reveal>
      </div>
    </section>
  );
}
