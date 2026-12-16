"use client";

import { useState } from "react";
import { COMPANY, FAQ_GROUPS } from "@/app/data";
import Fold from "./Fold";

/** The FAQ, by topic. Every answer is in the page; the other topics are folded away. */
export default function Questions() {
  const [topic, setTopic] = useState(FAQ_GROUPS[0].id);

  // arrow keys move between topics, as a screen reader expects of tabs
  const onKey = (e: React.KeyboardEvent) => {
    const i = FAQ_GROUPS.findIndex((g) => g.id === topic);
    const last = FAQ_GROUPS.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (to < 0) return;
    e.preventDefault();
    setTopic(FAQ_GROUPS[to].id);
    document.getElementById(`faq-tab-${FAQ_GROUPS[to].id}`)?.focus();
  };

  return (
    <section id="faq" className="iv-sec iv-faq" data-rv>
      <h2 className="iv-h2 iv-r">
        Before you <em>ask</em>
      </h2>
      <div role="tablist" aria-label="FAQ topics" className="iv-topics iv-r" style={{ ["--i" as string]: 1 }} onKeyDown={onKey}>
        {FAQ_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            id={`faq-tab-${g.id}`}
            aria-selected={g.id === topic}
            aria-controls={`faq-panel-${g.id}`}
            tabIndex={g.id === topic ? 0 : -1}
            onClick={() => setTopic(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>
      {FAQ_GROUPS.map((g) => (
        <div key={g.id} role="tabpanel" id={`faq-panel-${g.id}`} aria-labelledby={`faq-tab-${g.id}`} hidden={g.id !== topic} className="iv-qs iv-r" style={{ ["--i" as string]: 2 }}>
          {g.items.map((q) => (
            <Fold key={q.q} group={`faq-${g.id}`} head={<h3>{q.q}</h3>}>
              <p>{q.a}</p>
            </Fold>
          ))}
        </div>
      ))}
      <p className="iv-faq-more iv-r" style={{ ["--i" as string]: 3 }}>
        Something else? <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
    </section>
  );
}
