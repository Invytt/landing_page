import Link from "next/link";
import { COMPANY } from "@/app/data";

/** The last line of every page: who we are, how to reach us, the other pages. */
export default function Foot({ home = false }: { home?: boolean }) {
  return (
    <div className="iv-foot">
      <p>
        © {COMPANY.legalName}, {COMPANY.year}
      </p>
      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      <nav aria-label="More">
        {!home && <Link href="/">Home</Link>}
        <Link href="/help">Help</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="https://www.instagram.com/invytt" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href="https://x.com/invyttt" target="_blank" rel="noopener noreferrer">
          X
        </a>
      </nav>
    </div>
  );
}
