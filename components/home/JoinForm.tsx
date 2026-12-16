"use client";

import { useEffect, useId, useState } from "react";
import { EVENT } from "@/app/data";
import { getCountdown } from "@/lib/countdown";
import { LAUNCH_DATE_LABEL } from "@/lib/launch";
import { useWaitlist, type SubmitState } from "@/lib/use-waitlist";
import { JOIN } from "./content";

const LABEL: Record<SubmitState | "joined", string> = {
  idle: JOIN,
  loading: "Joining…",
  success: "You’re in",
  duplicate: "Already joined",
  invalid: JOIN,
  error: "Try again",
  joined: "You’re in",
};

/** "16 days to go", worked out in the visitor's browser. */
export function DaysLeft() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(getCountdown(new Date(EVENT.target).getTime(), Date.now()).days), []);
  const label = days === null || days < 1 ? "" : days === 1 ? "One day to go." : `${days} days to go.`;
  return (
    <>
      <span>Launching {LAUNCH_DATE_LABEL}.</span> <span>{label}</span>
    </>
  );
}

/** The waitlist, in the closing scene. */
export default function JoinForm() {
  const id = useId();
  const f = useWaitlist();
  const bad = f.state === "invalid" || f.state === "error";
  return (
    <div className="iv-join">
      <form onSubmit={f.submit} noValidate>
        <label htmlFor={id} className="iv-sr">
          Email address
        </label>
        <input
          id={id}
          ref={f.input}
          type="email"
          required
          value={f.email}
          onChange={(e) => f.change(e.target.value)}
          disabled={f.disabled}
          aria-invalid={f.state === "invalid" || undefined}
          aria-describedby={`${id}-s`}
          placeholder="you@email.com"
          autoComplete="email"
        />
        <button type="submit" disabled={f.disabled} className="iv-btn">
          {LABEL[f.shown]}
        </button>
      </form>
      <p id={`${id}-s`} role="status" data-bad={bad || undefined}>
        {f.message || "One welcome email now, one when we launch."}
      </p>
    </div>
  );
}
