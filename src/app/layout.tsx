import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, Oswald } from "next/font/google";
import { kontakt } from "@/lib/dane";
import "./globals.css";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "latin-ext"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
});

const opis =
  "Marcin Copik i Dominik Witkowski – śląski duet łączący bluesa, funk i rock'n'rolla. Koncerty w klubach w całej Polsce i koncerty domowe. Zaproś nas do siebie!";

export const metadata: Metadata = {
  metadataBase: new URL(kontakt.url),
  title: {
    default: "Copik & Witkowski – Dwuosobowa Orkiestra Funkowo-Bluesowa | Frywolnie Gryfując",
    template: "%s | Copik & Witkowski",
  },
  description: opis,
  keywords: [
    "Copik Witkowski",
    "Marcin Copik",
    "Dominik Witkowski",
    "Frywolnie Gryfując",
    "blues Śląsk",
    "funk",
    "koncert domowy",
    "Voodoolot",
    "Katowice",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "Frywolnie Gryfując",
    title: "Copik & Witkowski – Dwuosobowa Orkiestra Funkowo-Bluesowa",
    description: opis,
  },
};

export const viewport: Viewport = {
  themeColor: "#1e3a5c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${archivoBlack.variable} ${oswald.variable} ${archivo.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
