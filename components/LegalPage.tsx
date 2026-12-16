import Link from "next/link";
import type { ReactNode } from "react";
import "@/components/home/home.css";
import "@/components/home/pages.css";
import { COMPANY } from "@/app/data";
import Bar from "@/components/home/Bar";
import Foot from "@/components/home/Foot";
import { LINKS } from "@/components/home/content";
import { inter } from "@/components/home/fonts";
import LegalToc from "@/components/LegalToc";

type Kind = "help" | "privacy" | "terms";

type LegalPageProps = {
  title: string;
  summary: string;
  updated: string;
  /** which page this is, for the tabs */
  kind: Kind;
  children: ReactNode;
};

const PAGES: { kind: Kind; label: string; href: string }[] = [
  { kind: "help", label: "Help & FAQ", href: "/help" },
  { kind: "privacy", label: "Privacy policy", href: "/privacy" },
  { kind: "terms", label: "Terms of service", href: "/terms" },
];

/** The shared layout for Help, Privacy and Terms, in the home page's look: the app's red over black, Inter, hairlines. */
export default function LegalPage({ title, summary, updated, kind, children }: LegalPageProps) {
  return (
    <div className={`iv ${inter.variable}`}>
      <a href="#main" className="iv-skip">
        Skip to content
      </a>
      <Bar home="/" join="/#tickets" links={LINKS.map((l) => ({ ...l, href: `/${l.href}` }))} />
      <main id="main">
        <header className="iv-sec iv-doc-top">
          <div className="iv-glow" aria-hidden="true" />
          <h1>{title}</h1>
          <p className="iv-doc-sum">{summary}</p>
          <nav aria-label="Help and legal pages" className="iv-topics">
            {PAGES.map((p) => (
              <Link key={p.kind} href={p.href} aria-current={p.kind === kind ? "page" : undefined}>
                {p.label}
              </Link>
            ))}
          </nav>
          <ul className="iv-doc-meta">
            {updated.split(" · ").map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </header>
        <div className="iv-sec iv-doc">
          <LegalToc />
          <article id="legal-article" data-kind={kind}>
            {children}
          </article>
        </div>
      </main>
      <footer className="iv-tail">
        <address>
          {COMPANY.legalName}
          <br />
          PLOT NO-M-118, BARAMUNDA H.B COLONY, Baramunda Colony, Bhubaneswar, Khorda- 751003, Orissa
        </address>
        <Foot />
      </footer>
    </div>
  );
}
