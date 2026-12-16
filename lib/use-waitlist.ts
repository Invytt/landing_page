"use client";

import { useRef, useState } from "react";
import { INVALID_EMAIL_MESSAGE, isEmail, subscribe } from "@/lib/waitlist";
import { markJoined, useJoined } from "@/lib/waitlist-joined";

export type SubmitState = "idle" | "loading" | "success" | "duplicate" | "invalid" | "error";

/**
 * Everything a waitlist form does, without how it looks: checks the address
 * with the server's own rule, posts it, and knows when this visitor has
 * already joined from another form on the page.
 */
export function useWaitlist(onState?: (s: SubmitState) => void) {
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const joinedElsewhere = useJoined() && (state === "idle" || state === "invalid" || state === "error");
  const shown: SubmitState | "joined" = joinedElsewhere ? "joined" : state;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "loading" || state === "success" || joinedElsewhere) return;
    if (!isEmail(email)) {
      setState("invalid");
      setMessage(INVALID_EMAIL_MESSAGE);
      onState?.("invalid");
      input.current?.focus();
      return;
    }
    setState("loading");
    setMessage("");
    const result = await subscribe(email, process.env.NEXT_PUBLIC_SUBSCRIBE_URL as string);
    setState(result.state);
    setMessage(result.message);
    if (result.state === "success" || result.state === "duplicate") markJoined();
    onState?.(result.state);
  };

  const change = (value: string) => {
    setEmail(value);
    // editing is the fix: drop the complaint until the next submit
    if (state === "invalid") {
      setState("idle");
      setMessage("");
    }
  };

  return {
    input,
    email,
    change,
    submit,
    state,
    shown,
    joinedElsewhere,
    message: joinedElsewhere ? "You're on the list. We'll email you when we launch." : message,
    disabled: state === "loading" || state === "success" || joinedElsewhere,
  };
}
