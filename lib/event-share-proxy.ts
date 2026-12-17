const FUNCTION_BASE = "/functions/v1/public-event";
const FUNCTION_ACTIONS = new Set(["otp-send", "otp-verify"]);
const EVENT_PAGE_CACHE_CONTROL =
  "public, s-maxage=60, stale-while-revalidate=300";

/** Maps the public website route to the matching public Event Function route. */
export function upstreamPathForEventShare(path: string[]): string {
  const [first, second] = path;
  if (!first) return FUNCTION_BASE;
  if (FUNCTION_ACTIONS.has(first)) return `${FUNCTION_BASE}/${first}`;
  const eventPath = `${FUNCTION_BASE}/${encodeURIComponent(first)}`;
  return second === "og" ? `${eventPath}/og` : eventPath;
}

export function isEventShareAction(path: string[]): boolean {
  return FUNCTION_ACTIONS.has(path[0] ?? "");
}

export type EventPageCacheInput = {
  method: string;
  path: string[];
  status: number;
  /** The Event Function's own Cache-Control for this page, if it sent one. */
  upstream?: string | null;
};

const DIRECTIVE = (name: string, source: string): number | null => {
  const match = new RegExp(`(?:^|[,\\s])${name}=(\\d+)`).exec(source);
  return match ? Number(match[1]) : null;
};

/**
 * Cache only a successful event document. RSVP/OTP actions, missing events,
 * and all other function routes must never become shared cache entries.
 */
export function eventPageCacheControl(
  input: EventPageCacheInput,
): string | null {
  if (
    input.method !== "GET" ||
    input.path.length !== 1 ||
    isEventShareAction(input.path) ||
    input.status !== 200
  ) return null;
  // Near an event's start or end the function shortens its window so that
  // "Live now" and "ended" show on time. Follow it: the usual 60s + 5 min here
  // kept a page rendered before the start on screen for minutes after it.
  const upstream = input.upstream ?? "";
  const maxAge = DIRECTIVE("max-age", upstream);
  const stale = DIRECTIVE("stale-while-revalidate", upstream) ?? 0;
  // Its usual window is 30s + 5 min; anything shorter is on purpose.
  if (maxAge === null || maxAge + stale >= 330) return EVENT_PAGE_CACHE_CONTROL;
  return maxAge === 0 && stale === 0
    ? "no-store"
    : `public, s-maxage=${maxAge}, stale-while-revalidate=${stale}`;
}

/**
 * Headers the proxy sends to the Event Function. The guest's own address goes
 * along because the function limits OTP and RSVP requests per IP: without it
 * every guest looks like this server and they all share one allowance.
 * Vercel sets x-forwarded-for itself, so a visitor cannot forge it here.
 */
export function proxyRequestHeaders(incoming: Headers): Headers {
  const headers = new Headers({ "x-invytt-share-proxy": "1" });
  const contentType = incoming.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const clientIp = incoming.get("x-forwarded-for")?.split(",")[0].trim() ||
    incoming.get("x-real-ip")?.trim();
  if (clientIp) headers.set("x-forwarded-for", clientIp);
  return headers;
}

/** Remove transport policies from the upstream API domain that do not apply to
 * the public website and would otherwise block its stylesheet and images. */
export function proxyResponseHeaders(upstream: Headers): Headers {
  const headers = new Headers(upstream);
  headers.delete("content-security-policy");
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("set-cookie");
  return headers;
}

/** Move event metadata off the Supabase API origin onto the branded share URL. */
export function rewriteEventMetadataUrls(source: string, pageUrl: string): string {
  return source.replace(
    /https:\/\/(?:wcooewcipvdciduvudjp\.supabase\.co|edge-runtime\.supabase\.com)\/functions\/v1\/(?:public|private)-event\/[A-Za-z0-9_-]+(\/og)?/g,
    (_match, ogPath: string | undefined) => `${pageUrl}${ogPath ?? ""}`,
  );
}
