"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { isLite } from "@/lib/lite";

/**
 * Items that take turns by themselves while the section is on screen and
 * nobody is pointing at them; `hold(i)` picks one and waits six seconds.
 * Holds still for less motion.
 */
export function useTurns(box: RefObject<HTMLElement | null>, count: number, every: number, start = 0) {
  const [at, setAt] = useState(start);
  const held = useRef(0);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (isLite() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(id);
        if (!e.isIntersecting) return;
        id = window.setInterval(() => {
          if (document.hidden || performance.now() < held.current) return;
          setAt((i) => (i + 1) % count);
        }, every);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [box, count, every]);

  const hold = useCallback((i: number) => {
    held.current = performance.now() + 6000;
    setAt(i);
  }, []);
  return [at, hold] as const;
}
