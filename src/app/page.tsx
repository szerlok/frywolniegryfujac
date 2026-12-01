import { Naglowek } from "@/components/Naglowek";
import { GaleriaSekcja } from "@/components/sekcje/GaleriaSekcja";
import { Hero } from "@/components/sekcje/Hero";
import { Kontakt } from "@/components/sekcje/Kontakt";
import { ONas } from "@/components/sekcje/ONas";
import { Video } from "@/components/sekcje/Video";
import { Zapros } from "@/components/sekcje/Zapros";
import { kontakt, muzycy } from "@/lib/dane";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Witkowski & Copik",
  alternateName: ["Frywolnie Gryfując", "Dwuosobowa Orkiestra Funkowo-Bluesowa"],
  url: kontakt.url,
  genre: ["Blues", "Funk", "Rock'n'roll"],
  email: kontakt.email,
  telephone: "+48 504 277 055",
  foundingLocation: { "@type": "Place", name: "Śląsk, Polska" },
  sameAs: [kontakt.youtube],
  member: muzycy.map((m) => ({
    "@type": "OrganizationRole",
    roleName: m.rola,
    member: { "@type": "Person", name: m.imie },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Naglowek />
      <main className="overflow-x-clip">
        <Hero />
        <ONas />
        <Video />
        <Zapros />
        <GaleriaSekcja />
        <Kontakt />
      </main>
    </>
  );
}
