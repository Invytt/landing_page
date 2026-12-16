"use client";

import { useEffect, useState } from "react";
import Fold from "@/components/home/Fold";

type Item = { id: string; text: string };

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * "On this page": built from the article's section headings, with the
 * current section highlighted as you read. Sticky beside the text on wide
 * screens, a fold-out list on phones.
 */
export default function LegalToc() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLHeadingElement>("#legal-article h2"));
    const list = heads.map((h) => {
      if (!h.id) h.id = slug(h.textContent ?? "");
      return { id: h.id, text: h.textContent ?? "" };
    });
    setItems(list);
    if (!heads.length) return;
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        // the last heading that has scrolled past the top band wins
        let current: string | null = list[0]?.id ?? null;
        for (const h of heads) if (h.getBoundingClientRect().top < window.innerHeight * 0.3) current = h.id;
        setActive(current);
      },
      { rootMargin: "0px 0px -60% 0px", threshold: [0, 1] },
    );
    heads.forEach((h) => io.observe(h));
    const onScroll = () => {
      let current: string | null = list[0]?.id ?? null;
      for (const h of heads) if (h.getBoundingClientRect().top < window.innerHeight * 0.3) current = h.id;
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // the headings had no names until now: go to the one the address asked for
  useEffect(() => {
    if (items.length && window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [items]);

  if (!items.length) return <div className="iv-toc" />;

  const links = (
    <ol>
      {items.map((it) => (
        <li key={it.id}>
          <a href={`#${it.id}`} aria-current={it.id === active ? "location" : undefined}>
            {it.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="iv-toc">
      {/* phones and tablets */}
      <Fold head="On this page">{links}</Fold>
      {/* wide screens */}
      <nav aria-label="On this page">{links}</nav>
    </div>
  );
}
