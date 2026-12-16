"use client";

import { useEffect, useRef, useState } from "react";
import { isLite } from "@/lib/lite";
import { FILM_GO, isHeld } from "@/lib/opening";
import type { Film } from "./content";

/**
 * One of the app's splash films, slowed down. The file itself runs forward
 * and then back, so it loops without a cut or a dissolve.
 *
 * A still of it shows from the first paint and stays when the film can't
 * play, for less motion and in lite mode. It plays only while on screen,
 * silent.
 */
export default function Films({ film, priority = false }: { film: Film; priority?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = box.current, v = video.current;
    if (!el || !v || typeof v.play !== "function") return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches || isLite() || typeof IntersectionObserver === "undefined") return;
    let seen = false, go = false;
    const started = () => setRunning(true);
    v.addEventListener("playing", started, { once: true });
    // held on its first frame, the film itself is what the opening uncovers
    const first = () => {
      if (isHeld() && !go) setRunning(true);
    };
    v.addEventListener("loadeddata", first, { once: true });
    const sync = () => {
      if (!seen || document.hidden || calm.matches) return v.pause();
      const held = isHeld() && !go;
      if (held) v.preload = "auto";
      // fetched the first time it is needed
      if (!v.src) v.src = `${window.matchMedia("(max-width: 767px)").matches ? film.tall : film.wide}.mp4`;
      // fetched and shown, but still: the opening is lighting its first frame
      if (held) return;
      void v.play().catch(() => {});
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    const begin = () => {
      go = true;
      sync();
    };
    window.addEventListener(FILM_GO, begin);
    calm.addEventListener?.("change", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener(FILM_GO, begin);
      calm.removeEventListener?.("change", sync);
      v.removeEventListener("playing", started);
      v.removeEventListener("loadeddata", first);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, [film]);

  return (
    <div ref={box} className="iv-films" aria-hidden="true" data-running={running || undefined}>
      <picture>
        <source media="(max-width: 767px)" srcSet={`${film.tall}.webp`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${film.wide}.webp`} alt="" width={2560} height={1440} fetchPriority={priority ? "high" : undefined} loading={priority ? "eager" : "lazy"} draggable={false} />
      </picture>
      <video ref={video} muted loop playsInline preload="none" tabIndex={-1} disablePictureInPicture />
    </div>
  );
}
