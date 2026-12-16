"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "./Bits";
import { JOIN, LINKS } from "./content";

/**
 * The page's bar, small and centred: glass over the film, black glass once
 * the film has gone. On phones the links are behind a menu button, and the
 * bar itself opens downwards to show them.
 */
export default function Bar({
  links = LINKS,
  home = "#top",
  join = "#tickets",
}: {
  links?: { label: string; href: string }[];
  /** where the wordmark leads */
  home?: string;
  join?: string;
}) {
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  // Escape, or a tap anywhere else, folds the menu away
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    const tap = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", tap);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", tap);
    };
  }, [open]);

  useEffect(() => {
    let raf = 0;
    const look = () => {
      raf = 0;
      setPast(window.scrollY > window.innerHeight * 0.55);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(look);
    };
    look();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  return (
    <header ref={bar} className="iv-bar" data-past={past || undefined} data-open={open || undefined} style={{ ["--links" as string]: links.length } as CSSProperties}>
      <a href={home} className="iv-mark" aria-label={home === "#top" ? "Invytt, back to the top" : "Invytt, home page"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/wordmark-silver.webp" alt="Invytt" width={520} height={207} fetchPriority="high" />
      </a>
      <button ref={burger} type="button" className="iv-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="iv-menu" onClick={() => setOpen(!open)}>
        <i aria-hidden="true" />
      </button>
      <nav id="iv-menu" aria-label="Primary" className="iv-bar-links">
        {links.map((l, i) => (
          <a key={l.href} href={l.href} style={{ ["--i" as string]: i } as CSSProperties} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      <a href={join} className="iv-btn iv-btn-s" onClick={() => setOpen(false)}>
        {JOIN}
        <Arrow />
      </a>
    </header>
  );
}
