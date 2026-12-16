"use client";

import { useEffect } from "react";

/**
 * Brings each [data-rv] section in as it is reached, once. The page is
 * complete without it: sections only start hidden after this has run, and
 * never for less motion.
 */
export default function Rise() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".iv");
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.lite === "1") return;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("iv-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll<HTMLElement>("[data-rv]").forEach((s) => {
      // already on screen (a link into the page): leave it as it is
      if (s.getBoundingClientRect().top < window.innerHeight * 0.9) s.classList.add("iv-in");
      io.observe(s);
    });
    root.classList.add("iv-anim");
    return () => io.disconnect();
  }, []);
  return null;
}
