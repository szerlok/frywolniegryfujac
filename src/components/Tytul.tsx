import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; maly?: boolean };

export function Tytul({ children, className = "", maly = false }: Props) {
  return (
    <h2
      className={`font-naglowek leading-[0.92] font-bold tracking-tight uppercase ${
        maly ? "text-[clamp(2.75rem,5vw,4rem)]" : "text-[clamp(3rem,6vw,4.75rem)]"
      } ${className}`}
    >
      {children}
      <span aria-hidden className="kreska mt-4 h-2 w-24" />
    </h2>
  );
}
