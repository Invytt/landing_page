import type { ReactNode } from "react";
import type { Film } from "./content";
import Films from "./Films";
import Foot from "./Foot";
import JoinForm, { DaysLeft } from "./JoinForm";
import Steep from "./Steep";

/** The last scene: the onboarding screens' red ground, a splash film coming out of it, and the waitlist. */
export default function Closing({ id, film, title }: { id: string; film: Film; title: [ReactNode, ReactNode] }) {
  return (
    <footer id={id} className="iv-end" data-rv>
      <div className="iv-end-panel">
        <Steep />
        <div className="iv-end-film">
          <Films film={film} />
        </div>
        <i className="iv-end-veil" aria-hidden="true" />
        <div className="iv-end-copy">
          <p className="iv-end-date iv-r">
            <DaysLeft />
          </p>
          <h2 className="iv-r" style={{ ["--i" as string]: 1 }}>
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <p className="iv-end-line iv-r" style={{ ["--i" as string]: 2 }}>
            Join the list. We’ll tell you the moment you can send your first invite.
          </p>
          <div className="iv-r" style={{ ["--i" as string]: 3 }}>
            <JoinForm />
          </div>
        </div>
        <Foot home />
      </div>
    </footer>
  );
}
