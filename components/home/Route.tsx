"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { isLite } from "@/lib/lite";

export type Stop = {
  /** the step, on its pill */
  label: string;
  /** what it says while it runs */
  running: string;
  /** what it leaves behind */
  detail: string;
  /** not in the app yet: passed by, never ticked */
  soon?: boolean;
  /** how long it runs */
  ms?: number;
};

const calm = () => isLite() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* the stepping line, in a box 1000 across: the pills' middles are evenly apart,
   so every stretch between two is as long, and a step's share of the line is 1 / (n - 1) */
const FIRST = 100;
const LAST = 862;
const ROWS = [60, 150];
const HIGH = 212;
const R = 9;
const step = (n: number) => (LAST - FIRST) / (n - 1);
const middle = (i: number, n: number) => FIRST + i * step(n);
function route(n: number) {
  let d = "";
  for (let i = 0; i < n - 1; i++) {
    const y = ROWS[i % 2];
    const to = ROWS[(i + 1) % 2];
    const s = to > y ? 1 : -1;
    const x = middle(i, n) + step(n) / 2;
    d += ` H ${x - R} Q ${x} ${y} ${x} ${y + R * s} V ${to - R * s} Q ${x} ${to} ${x + R} ${to} H ${middle(i + 1, n)}`;
  }
  const end = ROWS[(n - 1) % 2];
  return { lit: `M ${FIRST} ${ROWS[0]}${d}`, base: `M -240 ${ROWS[0]} H ${FIRST}${d} H 1240`, tail: `M ${LAST} ${end} H 1240` };
}

/**
 * Steps as pills on one routed line, after Construct Design's Route Pills.
 * While a step runs its pill lights up and spins and the line draws to the
 * next; done, it is ticked and says what it left. On phones the line runs
 * straight down. It starts when it is reached, rests at the end and goes
 * again; for less motion it stands finished.
 */
export default function Route({ stops }: { stops: Stop[] }) {
  const n = stops.length;
  const dur = (i: number) => stops[i]?.ms ?? 1700;
  const total = stops.reduce((a, _, i) => a + dur(i), 0);
  const box = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLElement>(null);
  // -1: not started, 0..n-1: that step is running, n: all done
  const [at, setAt] = useState(-1);
  const live = useRef({ seen: false, held: -1e9, since: 0 });

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => void (live.current.seen = e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* each step runs for its time, then hands over */
  useEffect(() => {
    if (calm()) {
      setAt(n);
      return;
    }
    const L = live.current;
    L.since = performance.now();
    let id = 0;
    const go = () => {
      if (!L.seen || document.hidden || (at === n && performance.now() - L.held < 6000)) {
        id = window.setTimeout(go, 300);
        return;
      }
      setAt(at === -1 ? 0 : at >= n ? -1 : at + 1);
    };
    id = window.setTimeout(go, at === -1 ? 420 : at === n ? 4200 : (stops[at]?.ms ?? 1700));
    return () => window.clearTimeout(id);
  }, [at, n, stops]);

  /* the percentage is written straight into the page, ten times a second */
  useEffect(() => {
    let before = 0;
    for (let i = 0; i < Math.min(at, n); i++) before += stops[i].ms ?? 1700;
    const write = () => {
      const now = at >= 0 && at < n ? Math.min(stops[at].ms ?? 1700, performance.now() - live.current.since) : 0;
      if (pct.current) pct.current.textContent = `${at < 0 ? 0 : Math.round(((before + now) / total) * 100)}%`;
    };
    write();
    if (at < 0 || at >= n) return;
    const id = window.setInterval(write, 100);
    return () => window.clearInterval(id);
  }, [at, n, stops, total]);

  const jump = (i: number) => {
    live.current.held = performance.now();
    setAt(i);
  };
  const keys = (e: KeyboardEvent<HTMLOListElement>) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const to = Math.max(0, Math.min(n - 1, Math.max(0, Math.min(at, n - 1)) + d));
    jump(to);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[to]?.focus();
  };

  const state = (i: number) => (at === i ? "run" : at > i ? "done" : "wait");
  const lit = at < 0 ? 0 : Math.min(1, (at + 1) / (n - 1));
  const paths = route(n);
  return (
    <div ref={box} className="iv-route" style={{ ["--lit" as string]: lit, ["--ms" as string]: `${at < 0 ? 0 : at >= n - 1 ? 450 : dur(at)}ms` } as CSSProperties}>
      <div className="iv-map">
        <svg className="iv-line-across" viewBox={`0 0 1000 ${HIGH}`} aria-hidden="true">
          <path className="iv-base" d={paths.base} />
          <path className="iv-lit" d={paths.lit} pathLength={1} />
          <path className="iv-onward" data-on={at === n || undefined} d={paths.tail} pathLength={1} />
        </svg>
        <span className="iv-line-down" aria-hidden="true">
          <i />
        </span>
        <ol onKeyDown={keys}>
          {stops.map((s, i) => (
            <li
              key={s.label}
              data-s={state(i)}
              data-soon={s.soon || undefined}
              style={{ ["--x" as string]: `${middle(i, n) / 10}%`, ["--y" as string]: `${(ROWS[i % 2] / HIGH) * 100}%` } as CSSProperties}
            >
              <button type="button" aria-current={at === i ? "step" : undefined} onClick={() => jump(i)}>
                <i aria-hidden="true" />
                {s.label}
              </button>
              {s.soon ? (
                <span className="iv-soon">{s.detail}</span>
              ) : (
                <p>
                  <span aria-hidden="true">{s.running}</span>
                  <span>{s.detail}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className="iv-route-foot">
        <span aria-hidden="true">
          {stops.map((s, i) => (
            <i key={s.label} data-s={state(i)} style={{ ["--ms" as string]: `${dur(i)}ms` } as CSSProperties} />
          ))}
        </span>
        <b ref={pct} aria-hidden="true">
          0%
        </b>
        <button type="button" onClick={() => jump(0)}>
          Play again
        </button>
      </div>
    </div>
  );
}
