export const kontakt = {
  email: "frywolniegryfujac@gmail.com",
  telefon: "504 277 055",
  telefonHref: "tel:+48504277055",
  www: "frywolniegryfujac.pl",
  url: "https://frywolniegryfujac.pl",
  youtube: "https://www.youtube.com/@marcincopik2472/videos",
};

export const zapytanieMailto = `mailto:${kontakt.email}?subject=${encodeURIComponent(
  "Koncert domowy – zapytanie o termin",
)}&body=${encodeURIComponent(
  "Dzień dobry!\n\nChciał(a)bym zaprosić Was na koncert.\n\nData: \nMiejscowość: \nRodzaj wydarzenia (dom, impreza prywatna, klub): \nOrientacyjna liczba gości: \n\nPozdrawiam",
)}`;

export const nawigacja = [
  { href: "#o-nas", label: "O nas" },
  { href: "#video", label: "Video" },
  { href: "#zapros-nas", label: "Zaproś nas do domu" },
  { href: "#galeria", label: "Galeria" },
  { href: "#kontakt", label: "Kontakt" },
];

export const muzycy = [
  {
    imie: "Marcin Copik",
    rola: "wokal, gitara, kompozycje, teksty",
    opis: "Doświadczony wokalista, kompozytor, autor tekstów i gitarzysta, znany na Śląsku z występów w wielu formacjach. Grał m.in. w zespołach Czarne Komety z Południa, Highway, The Freax, Funky Stuff, Fire Trap czy MC & Funky Train. Dwukrotnie wystąpił na dużej scenie festiwalu Rawa Blues i trafił do Encyklopedii Polskiego Bluesa.",
  },
  {
    imie: "Dominik Witkowski",
    rola: "wokal, gitara akustyczna, harmonijka, kompozycje",
    opis: "Wokalista, kompozytor, gitarzysta (m.in. akustyczny) i harmonijkarz – przedstawiciel młodszego pokolenia muzyków dbających o żywe, tradycyjne brzmienie. Uczestnik festiwalu Front Porch Blues – Lauba Pełno Bluesa. Współpracował m.in. z Andrzejem Urnym, Markiem „Makaronem” Motyką, Józefem Skrzekiem, Januszem „Estepem” Wykpiszem oraz formacją Loża Masorza, z którą wystąpił w katowickim Spodku.",
  },
];

export const repertuar = ["Adrenalina", "Ogień", "To i Owo", "Zwabiciel", "Pod wiatr", "Ptaszysko"];

export type Film = {
  id: string;
  tytul: string;
  opis: string;
  miniatura?: "maxresdefault" | "hqdefault";
};

export const filmy: Film[] = [
  { id: "CxMci7rI7Vo", tytul: "Adrenalina", opis: "Dominik Witkowski & Marcin Copik" },
  { id: "W0z5n3-L2Ko", tytul: "Ogień", opis: "Dominik Witkowski & Marcin Copik" },
  { id: "qYlH8O1SBAI", tytul: "Pod wiatr", opis: "Dominik Witkowski & Marcin Copik" },
  { id: "V0NhXotjXiE", tytul: "To i owo", opis: "Marcin Copik & Dominik Witkowski" },
  {
    id: "fSNJaot_28Y",
    tytul: "Zwabiciel",
    opis: "Copik, Witkowski, Ryszard Kubera – Voodoolot",
    miniatura: "hqdefault",
  },
];

export const miniaturaFilmu = (f: Film) =>
  `https://i.ytimg.com/vi/${f.id}/${f.miniatura ?? "maxresdefault"}.jpg`;

export const zdjecia = [
  { src: "/img/galeria/m12.jpg", w: 1600, h: 900, alt: "Marcin Copik i Dominik Witkowski na scenie klubu" },
  { src: "/img/galeria/m15.jpg", w: 1287, h: 1600, alt: "Duet w domowym wnętrzu – Marcin z gitarą elektryczną, Dominik z akustyczną" },
  { src: "/img/galeria/m5.jpg", w: 1600, h: 899, alt: "Koncert na dachu o zachodzie słońca" },
  { src: "/img/galeria/m10.jpg", w: 1280, h: 1600, alt: "Dominik Witkowski z gitarą akustyczną, w tle Marcin Copik" },
  { src: "/img/galeria/m9.jpg", w: 1258, h: 1600, alt: "Marcin Copik śpiewa z gitarą, za nim Dominik Witkowski" },
  { src: "/img/galeria/m4.jpg", w: 1200, h: 1600, alt: "Koncert w industrialnej hali w niebieskim świetle" },
  { src: "/img/galeria/m3.jpg", w: 1600, h: 899, alt: "Scena plenerowa na tle zachodzącego słońca" },
  { src: "/img/galeria/m11.jpg", w: 1280, h: 1600, alt: "Duet grający w klubie z ceglaną podłogą" },
  { src: "/img/galeria/m7.jpg", w: 1280, h: 720, alt: "Marcin Copik w sali prób pełnej gitar" },
  { src: "/img/galeria/m14.jpg", w: 1392, h: 1600, alt: "Marcin Copik z gitarą przed starym oknem" },
  { src: "/img/galeria/m13.jpg", w: 1600, h: 900, alt: "Widok z góry na scenę klubu podczas koncertu" },
  { src: "/img/galeria/m8.jpg", w: 1200, h: 1600, alt: "Marcin Copik w studiu nagraniowym" },
  { src: "/img/galeria/m2.jpg", w: 1050, h: 697, alt: "Gitara w dłoniach muzyka – fot. Adam Adamowicz" },
  { src: "/img/galeria/m6.jpg", w: 1224, h: 689, alt: "Marcin Copik na plaży nad morzem" },
];
