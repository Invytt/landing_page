import { CalendarDays, ChartNoAxesColumn, ClipboardList, Images, IndianRupee, MessagesSquare, Phone, Sheet, Split, StickyNote, type LucideIcon } from "lucide-react";
import { STATEMENT, TOOLS } from "./content";

const ICONS: Record<(typeof TOOLS)[number], LucideIcon> = {
  "Google Sheets": Sheet,
  "Vendor calls": Phone,
  "Group chat": MessagesSquare,
  "UPI requests": IndianRupee,
  "Notes app": StickyNote,
  Calendar: CalendarDays,
  "WhatsApp polls": ChartNoAxesColumn,
  "Google Forms": ClipboardList,
  "Shared albums": Images,
  "Bill splitters": Split,
};

/** The idea: the host's promise, the ten tools it turns into, and the answer after them. */
export default function Statement() {
  return (
    <section id="problem" className="iv-sec iv-say" data-rv>
      <p className="iv-kick iv-r">{STATEMENT.label}</p>
      <p className="iv-statement">
        {STATEMENT.lines.map((l, i) => (
          <span key={l} className="iv-r" style={{ ["--i" as string]: 1 + i * 2 }}>
            {l}{" "}
          </span>
        ))}
      </p>
      <div className="iv-run iv-r" style={{ ["--i" as string]: 5 }}>
        <div>
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 || undefined}>
              {TOOLS.map((t) => {
                const Icon = ICONS[t];
                return (
                  <li key={t}>
                    <Icon strokeWidth={1.5} aria-hidden="true" />
                    {t}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
      <p className="iv-statement iv-turn iv-r" style={{ ["--i" as string]: 7 }}>
        {STATEMENT.turn}
      </p>
    </section>
  );
}
