"use client";

import { useEffect } from "react";
import { FILM_GO, OPENING_KEY } from "@/lib/opening";
import { TALL, WIDE } from "./lights";

/**
 * The page's opening: lights on.
 *
 * Black, with the wordmark. The party film's first frame is already there
 * underneath, in the dark. Its own string bulbs come on one by one, left to
 * right, each with the stutter of a filament and a pool of light around it.
 * The city's lights follow behind them. Then the light spreads out from the
 * bulbs until the dark has gone, and the film starts to move from the very
 * frame it was lit on. Nothing is drawn that the film does not hold: the
 * dark is a sheet over the hero with holes where its lights are, so when the
 * sheet has lifted there is nothing left to take away. About three seconds.
 *
 * A tap, a scroll or a key skips it. lib/opening.ts decides whether it plays.
 */

/* the clock, in seconds */
const MARK_IN = [0.1, 0.7]; // the wordmark comes up
const FIRST = 0.65; // the first bulb
const EVERY = 0.3; // then one after another (longer when there are few)
const CITY = 0.75; // the city's lights come on over this long, from the last bulb
const WAIT = 0.5; // from the last bulb to the dark lifting
const LIFT = 1.2; // the dark lifts
const SKIP = 0.3; // a tap lifts what's left this fast
const PATIENCE = 1800; // ms to wait for the first frame before giving up

const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const span = (t: number, [a, b]: number[]) => clamp((t - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;

/** A filament coming on, u seconds after its switch: on, a dip, on for good. */
function lit(u: number) {
  if (u <= 0) return 0;
  if (u < 0.05) return u / 0.05;
  if (u < 0.11) return 1 - 0.6 * ((u - 0.05) / 0.06);
  if (u < 0.2) return 0.4 + 0.6 * ((u - 0.11) / 0.09);
  return 1;
}

let alive = 0;

export default function Opening() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "1") return;
    alive++;
    let gone = false, raf = 0, words = 0, film = false;
    let drop = () => {};

    const letWordsIn = () => {
      if (words) return;
      root.dataset.opening = "in";
      words = window.setTimeout(() => {
        if (root.dataset.opening === "in") delete root.dataset.opening;
      }, 1700);
    };
    const letFilmGo = () => {
      if (film) return;
      film = true;
      window.dispatchEvent(new Event(FILM_GO));
    };
    const finish = () => {
      if (gone) return;
      gone = true;
      cancelAnimationFrame(raf);
      drop();
      delete root.dataset.intro;
      letFilmGo();
      letWordsIn();
    };

    const play = (still: HTMLImageElement) => {
      const sheet = document.createElement("div");
      const cv = document.createElement("canvas");
      const mark = document.createElement("img");
      const c = cv.getContext("2d");
      // the page came back already scrolled: there is no hero to open on
      if (!c || window.scrollY > window.innerHeight * 0.3) return finish();
      sheet.className = "iv-opening";
      sheet.setAttribute("aria-hidden", "true");
      mark.src = "/wordmark-silver.webp";
      mark.alt = "";
      mark.style.opacity = "0";
      sheet.append(cv, mark);

      const lights = /phone/.test(still.currentSrc || still.src) ? TALL : WIDE;
      const n = lights.bulbs.length;
      const every = n > 2 ? EVERY : 0.45;
      const last = FIRST + (n - 1) * every;
      const lift = [last + WAIT, last + WAIT + LIFT];
      // the city comes on left to right too, a little out of step
      const city = lights.city.map(([x, y], i) => ({ x, y, at: last + 0.1 + (CITY * (i + ((i * 7) % 5) / 5)) / lights.city.length }));

      let W = 0, H = 0, at = [0.5, 0.5];
      const size = () => {
        W = cv.width = window.innerWidth;
        H = cv.height = window.innerHeight;
        // which part of the frame the page keeps when it has to cut it (object-position)
        const [x = 50, y = 50] = getComputedStyle(still).objectPosition.split(" ").map(parseFloat);
        at = [x / 100, y / 100];
      };
      size();

      let skipAt = -1, clock = 0, prev = 0, shown = false;
      const skip = () => {
        if (skipAt < 0) skipAt = clock;
      };
      const ways = ["pointerdown", "wheel", "keydown", "touchstart"] as const;
      ways.forEach((w) => window.addEventListener(w, skip, { passive: true }));
      window.addEventListener("resize", size);
      document.body.appendChild(sheet);
      drop = () => {
        ways.forEach((w) => window.removeEventListener(w, skip));
        window.removeEventListener("resize", size);
        sheet.remove();
      };

      const glow = (x: number, y: number, r: number, stops: [number, string][]) => {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        for (const [at, colour] of stops) g.addColorStop(at, colour);
        c.fillStyle = g;
        c.fillRect(x - r, y - r, r * 2, r * 2);
      };

      const frame = (now: number) => {
        // its own clock, so a tab left in the background picks up where it was
        clock += Math.min(0.1, (now - (prev || now)) / 1000);
        prev = now;
        const t = clock;
        const cut = skipAt < 0 ? 1 : 1 - clamp((t - skipAt) / SKIP);
        if (t >= lift[1] || cut <= 0) return finish();
        const up = smooth(span(t, lift));

        // where the film's first frame is on the screen right now, as object-fit: cover lays it
        const box = still.getBoundingClientRect();
        const k = Math.max(box.width / still.naturalWidth, box.height / still.naturalHeight);
        const fw = still.naturalWidth * k, fh = still.naturalHeight * k;
        const fx = box.left + (box.width - fw) * at[0], fy = box.top + (box.height - fh) * at[1];

        let on = 0;
        const bulbs = lights.bulbs.map(([x, y, r], i) => {
          const u = t - (FIRST + i * every);
          on += lit(u) / n;
          return { x: fx + x * fw, y: fy + y * fh, r: r * fw, u, a: lit(u) };
        });

        // the dark: a little thinner for each bulb that is on, then lifting
        const dark = (1 - 0.14 * on) * (1 - up) * cut;
        c.globalCompositeOperation = "source-over";
        c.clearRect(0, 0, W, H);
        c.fillStyle = `rgb(10 10 10 / ${dark})`;
        c.fillRect(0, 0, W, H);

        // holes in it: each bulb itself, clear, and the pool of light it throws, which spreads as the dark lifts
        c.globalCompositeOperation = "destination-out";
        for (const b of bulbs) {
          if (b.a <= 0) continue;
          const pool = fw * (0.2 + 0.07 * (b.r / (0.01 * fw))) * (0.35 + 0.65 * out(clamp(b.u / 0.8))) * (1 + 2.4 * up);
          glow(b.x, b.y, pool, [[0, `rgb(0 0 0 / ${0.62 * b.a})`], [0.3, `rgb(0 0 0 / ${0.36 * b.a})`], [0.65, `rgb(0 0 0 / ${0.1 * b.a})`], [1, "rgb(0 0 0 / 0)"]]);
          glow(b.x, b.y, b.r * 5, [[0, `rgb(0 0 0 / ${b.a})`], [0.45, `rgb(0 0 0 / ${b.a})`], [1, "rgb(0 0 0 / 0)"]]);
        }
        for (const p of city) {
          const a = lit((t - p.at) * 1.6);
          if (a > 0) glow(fx + p.x * fw, fy + p.y * fh, Math.max(5, fw * 0.007), [[0, `rgb(0 0 0 / ${a})`], [0.5, `rgb(0 0 0 / ${0.8 * a})`], [1, "rgb(0 0 0 / 0)"]]);
        }

        // the flash of a filament catching, laid over its own bulb and gone within a moment
        c.globalCompositeOperation = "lighter";
        for (const b of bulbs) {
          const flash = b.u > 0 ? Math.exp(-b.u / 0.16) * b.a * dark : 0;
          if (flash > 0.01) glow(b.x, b.y, b.r * 9, [[0, `rgb(255 214 150 / ${0.5 * flash})`], [0.35, `rgb(255 170 80 / ${0.2 * flash})`], [1, "rgb(255 150 60 / 0)"]]);
        }

        mark.style.opacity = String(smooth(span(t, MARK_IN)) * (1 - smooth(span(t, [lift[0] - 0.25, lift[0] + 0.3]))) * cut);

        // the film moves once its frame is all but lit; the words follow it
        if (up > 0.86 || skipAt >= 0) letFilmGo();

        // the sheet covers the page now: the cover from before the first paint can go
        if (!shown) {
          shown = true;
          delete root.dataset.intro;
          try {
            sessionStorage.setItem(OPENING_KEY, "1");
          } catch {
            /* private mode: it may play again, that's all */
          }
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    const late = window.setTimeout(finish, PATIENCE);
    const start = (still: HTMLImageElement) => {
      window.clearTimeout(late);
      if (gone) return;
      try {
        play(still);
      } catch {
        finish();
      }
    };
    // the hero's own still: the film's first frame, already on the page
    const still = document.querySelector<HTMLImageElement>(".iv-hero .iv-films img");
    if (!still) finish();
    else if (still.complete && still.naturalWidth) start(still);
    else {
      still.addEventListener("load", () => start(still), { once: true });
      still.addEventListener("error", finish, { once: true });
    }

    return () => {
      alive--;
      window.clearTimeout(late);
      cancelAnimationFrame(raf);
      if (gone) return;
      gone = true;
      drop();
      // really leaving, not React mounting twice in development: show what's under it
      window.setTimeout(() => {
        if (alive) return;
        delete root.dataset.intro;
        delete root.dataset.opening;
        window.dispatchEvent(new Event(FILM_GO));
      }, 0);
    };
  }, []);
  return null;
}
