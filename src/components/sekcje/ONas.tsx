import { muzycy, repertuar } from "@/lib/dane";
import { Papier } from "../Papier";
import { Reveal } from "../Reveal";
import { Tytul } from "../Tytul";

export function ONas() {
  return (
    <Papier id="o-nas" seed={11}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-0">
          <Reveal className="lg:pr-10">
            <Tytul>O nas</Tytul>
            <p className="mt-6 text-[1.05rem] leading-relaxed">
              <strong>Marcin Copik</strong> i <strong>Dominik Witkowski</strong> to śląski duet
              muzyczny określany jako „Dwuosobowa Orkiestra Funkowo-Bluesowa”. Łączą w swojej
              twórczości bluesa, funk i dynamicznego rock&apos;n&apos;rolla. Koncertują w klubach
              w całej Polsce, a ich wspólny projekt bywa też kojarzony pod szyldem{" "}
              <em>„Voodoolot”</em>.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed">
              Grają autorskie utwory i koncerty pełne improwizacji. Są stałymi bywalcami śląskich
              klubów i jam sessions – m.in. w ramach inicjatywy Kato Blues Faces czy w katowickim
              klubie „Skrzydlaty Byk”.
            </p>
          </Reveal>

          {muzycy.map((m, i) => (
            <Reveal
              key={m.imie}
              opoznienie={120 * (i + 1)}
              className="border-atrament/25 lg:border-l lg:px-8"
            >
              <h3 className="font-naglowek text-3xl font-bold tracking-tight uppercase">
                {m.imie}
                <span aria-hidden className="kreska mt-2 h-1.5 w-14" />
              </h3>
              <p className="mt-3 font-naglowek text-sm font-medium tracking-widest text-pomarancz-ciemny uppercase">
                {m.rola}
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed">{m.opis}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-atrament/25 pt-8">
          <span className="font-naglowek text-lg font-bold tracking-wider uppercase">
            W repertuarze:
          </span>
          {repertuar.map((t) => (
            <span
              key={t}
              className="rounded-full border-2 border-atrament px-4 py-1 font-naglowek text-sm font-semibold tracking-wide uppercase"
            >
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </Papier>
  );
}
