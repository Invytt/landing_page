"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { isLite } from "@/lib/lite";
import { EXPLORE } from "./content";
import Steep from "./Steep";
import { useTurns } from "./useTurns";

/* Where each photo sits on the stage (percent of it), its depth, and the side it
   flies in from; then the same on phones, for the five shown there. In the
   order of EXPLORE.photos. */
type Spot = { l: number; t: number; w: number; ar: number; z: number; fx: number; fy: number; pl?: number; pt?: number; pw?: number };
const SPOTS: Spot[] = [
  { l: 33, t: 30, w: 34, ar: 1.52, z: 1, fx: 0, fy: 26, pl: 13, pt: 37, pw: 74 },
  { l: 2.5, t: 46, w: 17, ar: 1.34, z: 1.9, fx: -30, fy: 6, pl: 4, pt: 72, pw: 45 },
  { l: 15.5, t: 68, w: 19, ar: 1.61, z: 2.6, fx: -18, fy: 30, pl: 54, pt: 78.5, pw: 42 },
  { l: 70, t: 51, w: 16.5, ar: 1.26, z: 2.2, fx: 30, fy: 12 },
  { l: 73, t: 14, w: 13, ar: 1.39, z: 3.2, fx: 24, fy: -24 },
  { l: 14, t: 12, w: 12.5, ar: 1.36, z: 3.6, fx: -24, fy: -22, pl: 4, pt: 12, pw: 42 },
  { l: 75.5, t: 34.5, w: 9, ar: 1.33, z: 4.2, fx: 20, fy: -30 },
  { l: 86.5, t: 29, w: 11, ar: 1.29, z: 2.4, fx: 30, fy: -8 },
  { l: 3, t: 27, w: 11, ar: 1.21, z: 2.8, fx: -30, fy: -10 },
  { l: 88, t: 53, w: 9.5, ar: 0.85, z: 3.4, fx: 26, fy: 18 },
  { l: 2.5, t: 72, w: 10.5, ar: 1.43, z: 3.9, fx: -28, fy: 26 },
  { l: 17.5, t: 32, w: 9, ar: 1.33, z: 4.4, fx: -22, fy: -14 },
  { l: 61, t: 73, w: 15, ar: 1.45, z: 2.9, fx: 14, fy: 30 },
  { l: 43, t: 11, w: 12, ar: 1.5, z: 3, fx: 4, fy: -28, pl: 53, pt: 18, pw: 43 },
];

/**
 * Public events: a headline set huge, with fourteen real nights out flying in
 * around it and drifting at their own depths. After the hero of Construct
 * Design's Rootwork; here the words stay on top, so none is ever covered.
 * The kinds of event lift their own photos, by themselves or when picked.
 */
export default function Explore() {
  const box = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(EXPLORE.kinds.length);
  const [at, hold] = useTurns(box, count, 2300);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    const set = () => setCount(phone.matches ? EXPLORE.onPhone : EXPLORE.kinds.length);
    set();
    phone.addEventListener?.("change", set);
    return () => phone.removeEventListener?.("change", set);
  }, []);

  /* one loop writes three numbers; each photo moves by its depth times them */
  useEffect(() => {
    const el = box.current, st = stage.current;
    if (!el || !st || typeof IntersectionObserver === "undefined") return;
    if (isLite() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, on = false, px = 0, py = 0, x = 0, y = 0;
    const frame = (t: number) => {
      raf = 0;
      if (!on || document.hidden) return;
      const r = st.getBoundingClientRect();
      const tx = Math.sin(t * 0.00021) * 0.7 + Math.sin(t * 0.00053) * 0.25 + px * 0.9;
      const ty = Math.cos(t * 0.00017) * 0.55 + Math.sin(t * 0.00041) * 0.2 + py * 0.7;
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      st.style.setProperty("--hx", x.toFixed(4));
      st.style.setProperty("--hy", y.toFixed(4));
      st.style.setProperty("--sy", Math.max(0, Math.min(1.2, -r.top / (r.height || 1))).toFixed(4));
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && on && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = st.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      wake();
    });
    io.observe(st);
    el.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", wake);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  return (
    <section ref={box} id="explore" className="iv-explore" data-rv>
      <Steep />
      <div ref={stage} className="iv-sky">
        {EXPLORE.photos.map((k, i) => {
          const s = SPOTS[i];
          const spot = { "--l": s.l, "--t": s.t, "--w": s.w, "--ar": s.ar, "--z": s.z, "--fx": s.fx, "--fy": s.fy, "--d": i, "--pl": s.pl, "--pt": s.pt, "--pw": s.pw };
          return (
            <div key={k.img} className="iv-snap" data-wide={s.pl === undefined || undefined} data-on={at === k.kind || undefined} style={spot as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && hold(k.kind)} onClick={() => hold(k.kind)}>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.img} alt={k.alt} width={800} height={Math.round(800 / s.ar)} loading="lazy" decoding="async" draggable={false} />
              </div>
            </div>
          );
        })}
        <h2>
          {EXPLORE.title.map((l, i) => (
            <span key={l}>{i === 1 ? <em>{l}</em> : l} </span>
          ))}
        </h2>
      </div>
      <p className="iv-r">{EXPLORE.line}</p>
      <div className="iv-kinds iv-r" role="group" aria-label="Kinds of public events" style={{ ["--i" as string]: 1 }}>
        {EXPLORE.kinds.map((k, i) => (
          <button key={k} type="button" data-wide={i >= EXPLORE.onPhone || undefined} aria-pressed={at === i} onPointerEnter={(e) => e.pointerType === "mouse" && hold(i)} onClick={() => hold(i)}>
            {k}
          </button>
        ))}
      </div>
    </section>
  );
}
