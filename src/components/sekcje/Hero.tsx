import Image from "next/image";
import { IkonaKalendarz, IkonaPlay } from "../Ikony";

function Plama() {
  return (
    <Image
      src="/img/hero_shape.png"
      alt=""
      aria-hidden
      width={1948}
      height={2557}
      preload
      sizes="(min-width: 1024px) 38rem, 100vw"
      className="pointer-events-none absolute top-[-6%] left-[-12%] h-auto w-[118%] max-w-none"
    />
  );
}

export function Hero() {
  return (
    <section id="start" className="tlo-granat relative overflow-hidden pt-40 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-end gap-6 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 pb-14 lg:pb-24">
          <h1 className="font-display text-[clamp(3rem,8vw,5.6rem)] leading-[0.95] tracking-tight text-krem-jasny uppercase drop-shadow-[0_3px_0_rgb(0_0_0/0.35)]">
            Witkowski
            <br />& Copik
          </h1>
          <span aria-hidden className="mt-5 block h-2 w-56 rounded-[1px] bg-pomarancz" />
          <p className="mt-5 max-w-md font-sans text-2xl leading-tight font-extrabold text-krem-jasny md:text-[1.75rem]">
            Dwuosobowa Orkiestra Funkowo-Bluesowa
          </p>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-krem/85">
            Śląski duet, który łączy bluesa, funk i rock&apos;n&apos;rolla z energią żywych
            koncertów.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#video" className="przycisk przycisk-pomarancz">
              <IkonaPlay className="h-4 w-4" /> Posłuchaj
            </a>
            <a href="#zapros-nas" className="przycisk przycisk-obrys text-krem-jasny">
              <IkonaKalendarz className="h-5 w-5" /> Zaproś nas
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] self-end">
          <Plama />
          <div className="relative">
            <Image
              src="/img/duet-hero.webp"
              alt="Marcin Copik z gitarą elektryczną i Dominik Witkowski z gitarą akustyczną"
              width={1100}
              height={1375}
              preload
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="relative h-auto w-full -rotate-2 drop-shadow-[0_12px_18px_rgb(0_0_0/0.5)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 -rotate-2 opacity-20 mix-blend-multiply"
              style={{
                backgroundImage: "radial-gradient(circle, #1b1410 0.9px, transparent 1.3px)",
                backgroundSize: "5px 5px",
                maskImage: "url(/img/duet-hero.webp)",
                maskSize: "100% 100%",
                WebkitMaskImage: "url(/img/duet-hero.webp)",
                WebkitMaskSize: "100% 100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
