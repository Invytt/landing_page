"use client";

import { useId } from "react";
import { useWaitlist, type SubmitState } from "@/lib/use-waitlist";
import { cn } from "@/lib/utils";

export type { SubmitState };

const BUTTON_LABEL: Record<SubmitState | "joined", string> = {
  idle: "Get early access",
  loading: "Joining…",
  success: "You're in ✓",
  duplicate: "Already joined",
  // the fix is in the field, not in pressing the button again
  invalid: "Get early access",
  error: "Try again",
  joined: "You're in ✓",
};

/**
 * The waitlist email form. Checks the address with the server's own rule,
 * posts to the Supabase `subscribe` function through lib/waitlist, and reports
 * each state change to the parent. Once the visitor joins from any form, every
 * form on the page shows them as joined.
 */
export default function WaitlistForm({
  onState,
  night = false,
  className,
  id: wrapperId,
  hint = "A welcome email now, and one more when we launch. No spam.",
}: {
  onState?: (s: SubmitState) => void;
  night?: boolean;
  className?: string;
  id?: string;
  hint?: string;
}) {
  const id = useId();
  const statusId = `${id}-status`;
  const { input, email, change, submit, state, shown, message, disabled } = useWaitlist(onState);

  return (
    <div id={wrapperId} className={className}>
      <form
        onSubmit={submit}
        className={cn(
          "flex w-full flex-col gap-2 rounded-[28px] border-2 border-ink bg-white p-1.5 sm:flex-row sm:items-center sm:rounded-full sm:pl-5",
        )}
      >
        <label className="sr-only" htmlFor={id}>
          Email address
        </label>
        <input
          id={id}
          type="email"
          required
          ref={input}
          value={email}
          onChange={(e) => change(e.target.value)}
          disabled={disabled}
          aria-invalid={state === "invalid" || undefined}
          aria-describedby={statusId}
          placeholder="you@email.com"
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-ink placeholder:text-muted focus:outline-none disabled:opacity-60 sm:px-0"
        />
        <button
          type="submit"
          disabled={disabled}
          className={cn(
            "stk-btn shrink-0 hover:!translate-x-0 hover:!translate-y-0 active:!translate-x-0 active:!translate-y-0 active:scale-[0.97]",
            shown === "success" || shown === "joined"
              ? "bg-going text-goingtext"
              : state === "duplicate"
                ? "bg-sand text-ink"
                : "bg-coral text-white hover:bg-deep",
          )}
        >
          {BUTTON_LABEL[shown]}
        </button>
      </form>
      <p
        id={statusId}
        role="status"
        className={cn(
          "mt-3 text-sm font-medium",
          state === "error" || state === "invalid"
            ? night
              ? "text-peach"
              : "text-deep"
            : shown === "success" || shown === "duplicate" || shown === "joined"
              ? night
                ? "text-mint"
                : "text-goingtext"
              : night
                ? "text-nightmuted"
                : "text-muted",
        )}
      >
        {message || hint}
      </p>
    </div>
  );
}
