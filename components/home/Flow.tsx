import { FLOW } from "./content";
import Route from "./Route";

/** How it works: six steps on one line, straight on the black. */
export default function Flow() {
  return (
    <section id="how-it-works" className="iv-sec iv-flow" data-rv>
      <h2 className="iv-h2 iv-r">
        How it <em>works</em>
      </h2>
      <p className="iv-h2-sub iv-r" style={{ ["--i" as string]: 1 }}>
        The whole night, in six steps.
      </p>
      <div className="iv-r" style={{ ["--i" as string]: 2 }}>
        <Route stops={FLOW} />
      </div>
    </section>
  );
}
