import { Fragment } from "react";
import "@/components/home/home.css";
import { inter } from "@/components/home/fonts";
import Bar from "@/components/home/Bar";
import Opening from "@/components/home/Opening";
import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Handles from "@/components/home/Handles";
import Flow from "@/components/home/Flow";
import Features from "@/components/home/Features";
import Explore from "@/components/home/Explore";
import Questions from "@/components/home/Questions";
import Closing from "@/components/home/Closing";
import { FRIENDS, JOIN, PARTY } from "@/components/home/content";
import Rise from "@/components/home/Rise";
import SmoothScroll from "@/components/site/SmoothScroll";
import { LAUNCH_DATE_LABEL } from "@/lib/launch";

/**
 * The home page, in the app's own look: the splash films full screen, black
 * that turns to the app's red and back, and Inter throughout, never above
 * medium. Laid out after Construct Design's Cusp.
 */
export default function Home() {
  return (
    <div className={`iv ${inter.variable}`}>
      <a href="#main" className="iv-skip">
        Skip to content
      </a>
      <Opening />
      <SmoothScroll />
      <Rise />
      <Bar />
      <main id="main">
        <Hero
          film={PARTY}
          title={[
            "Every good plan",
            <Fragment key="second-line">
              starts with an <em>invite</em>
            </Fragment>,
          ]}
          sub="From the first invite to the last photo, Invytt runs the night with you."
          cta={{ id: "hero-cta", href: "#tickets", label: JOIN }}
          down="#problem"
          foot={[`Launching ${LAUNCH_DATE_LABEL}`, "Made for hosts in India"]}
        />
        <Statement />
        <Handles />
        <Features />
        <Flow />
        <Explore />
        <Questions />
      </main>
      <Closing
        id="tickets"
        film={FRIENDS}
        title={[
          "So, who are",
          <>
            you <em>inviting?</em>
          </>,
        ]}
      />
    </div>
  );
}
