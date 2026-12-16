"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isLite } from "@/lib/lite";
import type { Film } from "./content";
import Films from "./Films";
import { Slide } from "./Bits";

/**
 * The first screen: the app's party film, full screen and slow, dissolving into
 * black at the foot, with no colour laid over it. The film
 * leans a little toward the pointer and sinks as the page scrolls.
 */
export default function Hero({
  film,
  title,
  sub,
  cta,
  down,
  foot,
}: {
  film: Film;
  /** two lines; the one stronger word in <em> */
  title: [ReactNode, ReactNode];
  sub: string;
  cta: { id: string; href: string; label: string };
  /** where "Keep scrolling" goes */
  down: string;
  foot: [string, string];
}) {
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = hero.current;
    if (!el || isLite() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = { x: 0, y: 0 }, at = { x: 0, y: 0 };
    let raf = 0, prev = 0, last = -1;
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(4));
    const step = (now: number) => {
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      const k = 1 - Math.exp(-dt / 260);
      at.x += (to.x - at.x) * k;
      at.y += (to.y - at.y) * k;
      set("--cx", at.x);
      set("--cy", at.y);
      if (Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.002) raf = requestAnimationFrame(step);
      else raf = prev = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      to.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      to.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      wake();
    };
    const leave = () => {
      to.x = to.y = 0;
      wake();
    };
    let tick = 0;
    const scroll = () => {
      if (tick) return;
      tick = requestAnimationFrame(() => {
        tick = 0;
        const s = Math.max(0, Math.min(1, window.scrollY / (el.offsetHeight || 1)));
        if (s !== last) set("--sc", (last = s));
      });
    };
    scroll();
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(tick);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <section ref={hero} id="top" className="iv-hero" aria-label="Introduction">
      <div className="iv-hero-film">
        <Films film={film} priority />
      </div>
      <div className="iv-hero-fall" aria-hidden="true" />
      <div className="iv-hero-copy">
        <h1 className="iv-h1">
          <span>{title[0]}</span> <span>{title[1]}</span>
        </h1>
        <p className="iv-hero-sub">{sub}</p>
        <Slide id={cta.id} href={cta.href}>
          {cta.label}
        </Slide>
      </div>
      <div className="iv-hero-foot">
        <span>{foot[0]}</span>
        <a href={down} className="iv-down">
          Keep scrolling
        </a>
        <span>{foot[1]}</span>
      </div>
    </section>
  );
}
