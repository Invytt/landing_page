"use client";

import { useRef } from "react";
import { FEATURES } from "./content";
import { useTurns } from "./useTurns";

/** One night in five chapters, a row each: when it is, the promise, a line on it, a night like it. */
export default function Features() {
  const box = useRef<HTMLElement>(null);
  const [at, hold] = useTurns(box, FEATURES.length, 2400);
  return (
    <section ref={box} id="features" className="iv-sec iv-features" data-rv>
      <h2 className="iv-h2 iv-r">
        One night, start to <em>finish</em>
      </h2>
      <p className="iv-h2-sub iv-r" style={{ ["--i" as string]: 1 }}>
        You do the inviting. Invytt does the chasing.
      </p>
      <ul className="iv-rows">
        {FEATURES.map((f, i) => (
          <li
            key={f.name}
            className="iv-row iv-r"
            style={{ ["--i" as string]: i + 2 }}
            data-on={at === i || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && hold(i)}
            onClick={() => hold(i)}
          >
            <h3>
              <small>
                {String(i + 1).padStart(2, "0")} · {f.when}
              </small>
              {f.name}
            </h3>
            <p>{f.line}</p>
            <div className="iv-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.img} alt="" width={800} height={480} loading="lazy" draggable={false} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
