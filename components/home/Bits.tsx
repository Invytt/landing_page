import type { ReactNode } from "react";

export const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 10h13M11.500 5l5 5-5 5" />
  </svg>
);

/** The splash screen's "Get started" slider, as a link: the white knob runs across when you point at it. */
export function Slide({ id, href, children }: { id?: string; href: string; children: ReactNode }) {
  return (
    <a id={id} href={href} className="iv-slide">
      <span className="iv-slide-knob">
        <Arrow />
      </span>
      <span className="iv-slide-word">{children}</span>
      <span className="iv-slide-chev" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </a>
  );
}
