import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const obrys = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const IkonaYoutube = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

export const IkonaPlay = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
  </svg>
);

export const IkonaKalendarz = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2" />
  </svg>
);

export const IkonaMail = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <path d="m3 6.5 9 6.5 9-6.5" />
  </svg>
);

export const IkonaTelefon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <path d="M5 3.5h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6.5 6.5l1.4-2.3 4.6 1.8V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const IkonaGlobus = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

export const IkonaStrzalka = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IkonaMenu = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IkonaZamknij = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...obrys} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
