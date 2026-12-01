import { Galeria } from "../Galeria";
import { Reveal } from "../Reveal";
import { Tytul } from "../Tytul";

export function GaleriaSekcja() {
  return (
    <section id="galeria" className="tlo-granat relative py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[17rem_1fr] lg:gap-10">
        <Reveal>
          <Tytul className="text-krem-jasny">Galeria</Tytul>
          <p className="mt-6 text-lg leading-relaxed text-krem/85">
            Koncerty, kulisy, ludzie i muzyczna energia.
          </p>
          <p className="mt-3 text-sm text-krem/60">Kliknij zdjęcie, aby je powiększyć.</p>
        </Reveal>
        <Reveal opoznienie={150} className="min-w-0">
          <Galeria />
        </Reveal>
      </div>
    </section>
  );
}
