"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { HANDLES } from "./content";
import { useTurns } from "./useTurns";

const N = HANDLES.length;

/**
 * Six tall rings in a row, one of them open at a time as a red sun: the
 * question a host has, the part of the app that answers it, what's in it.
 * After the awards row of Construct Design's Moss & Mortar.
 */
export default function Handles() {
  const box = useRef<HTMLElement>(null);
  const [at, hold] = useTurns(box, N, 3200, 2);
  // the ring the sun has just left, which turns back in
  const [left, setLeft] = useState(-1);
  const was = useRef(at);
  useEffect(() => {
    if (was.current !== at) setLeft(was.current);
    was.current = at;
  }, [at]);

  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const to = (at + d + N) % N;
    hold(to);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[to]?.focus();
  };

  const open = HANDLES[at];
  return (
    <section ref={box} id="handles" className="iv-sec iv-handles" data-rv>
      <p className="iv-kick iv-r">What every host carries</p>
      <h2 className="iv-h2 iv-r" style={{ ["--i" as string]: 1 }}>
        Every host asks the same six <em>questions</em>
      </h2>
      <div className="iv-r" style={{ ["--i" as string]: 2 }}>
        <div className="iv-rings" role="group" aria-label="The six questions" data-moved={left >= 0 || undefined} style={{ ["--a" as string]: at } as CSSProperties} onKeyDown={keys}>
          {HANDLES.map((f, i) => (
            <button
              key={f.name}
              type="button"
              className="iv-ring"
              data-on={i === at || undefined}
              data-left={i === left || undefined}
              aria-pressed={i === at}
              aria-label={`${f.name}${f.soon ? ", coming soon" : ""}. ${f.asks} ${f.items.join(", ")}.`}
              style={{ ["--k" as string]: i, ["--after" as string]: i > at ? 1 : 0 } as CSSProperties}
              onPointerEnter={(e) => e.pointerType === "mouse" && hold(i)}
              onClick={() => hold(i)}
            >
              <span>{f.name}</span>
            </button>
          ))}
          <div className="iv-sun" aria-hidden="true">
            <div key={at}>
              {open.soon && <i>Coming soon</i>}
              <p>{open.asks}</p>
              <b>{open.name}</b>
              <ul>
                {open.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <p className="iv-h2-sub iv-bridge iv-r" style={{ ["--i" as string]: 3 }}>
        Invytt answers all six. Here’s how one night goes.
      </p>
    </section>
  );
}
