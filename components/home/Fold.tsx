"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { isLite } from "@/lib/lite";

const MS = 460;
const EASE = "cubic-bezier(0.32, 0.72, 0.16, 1)";
const turning = new WeakMap<HTMLDetailsElement, Animation>();

/** Opens or closes one, from wherever it stands: it can be turned round half way. */
function turn(d: HTMLDetailsElement, on: boolean) {
  const body = d.lastElementChild as HTMLElement;
  const from = d.open ? body.getBoundingClientRect().height : 0;
  const seen = d.open ? getComputedStyle(body).opacity : "0";
  turning.get(d)?.cancel();
  d.toggleAttribute("data-on", on);
  if (on) d.open = true;
  const to = on ? body.getBoundingClientRect().height : 0;
  const a = body.animate(
    [
      { height: `${from}px`, opacity: seen },
      { height: `${to}px`, opacity: on ? 1 : 0 },
    ],
    { duration: MS, easing: EASE, fill: "forwards" },
  );
  turning.set(d, a);
  a.onfinish = () => {
    if (!on) d.open = false;
    a.cancel();
    turning.delete(d);
  };
}

/**
 * A question that folds. It is a plain <details>, so it works without this
 * script and can be found by a search in the page; with it, the answer
 * glides open and the one open before it in the same `group` glides shut in
 * the same moment, so what is below moves once.
 */
export default function Fold({ head, group, children }: { head: ReactNode; group?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const glides = useRef(false);

  useEffect(() => {
    const d = ref.current!;
    glides.current = typeof d.animate === "function" && !isLite() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the browser's own "one at a time" shuts the other at once
    if (glides.current) d.removeAttribute("name");
  }, []);

  const press = (e: MouseEvent) => {
    const d = ref.current!;
    if (!glides.current) return;
    e.preventDefault();
    const on = !d.hasAttribute("data-on");
    if (on && group) {
      document.querySelectorAll<HTMLDetailsElement>("details[data-on]").forEach((o) => o !== d && o.dataset.group === group && turn(o, false));
    }
    turn(d, on);
  };

  return (
    <details
      ref={ref}
      className="iv-q"
      name={group}
      data-group={group}
      // opened or shut by the browser (no motion, or a search in the page)
      onToggle={(e) => !turning.has(e.currentTarget) && e.currentTarget.toggleAttribute("data-on", e.currentTarget.open)}
    >
      <summary onClick={press}>
        {head}
        <i aria-hidden="true" />
      </summary>
      <div className="iv-q-a">{children}</div>
    </details>
  );
}
