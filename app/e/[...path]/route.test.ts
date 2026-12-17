import { describe, expect, it } from "vitest";

import {
  eventPageCacheControl,
  proxyRequestHeaders,
  proxyResponseHeaders,
  rewriteEventMetadataUrls,
  upstreamPathForEventShare,
} from "@/lib/event-share-proxy";

describe("event share proxy routing", () => {
  it("sends a public share page to the public-event Edge Function", () => {
    expect(upstreamPathForEventShare(["abc123"])).toBe(
      "/functions/v1/public-event/abc123",
    );
  });

  it("sends OTP endpoints to the public-event Edge Function", () => {
    expect(upstreamPathForEventShare(["otp-send"])).toBe(
      "/functions/v1/public-event/otp-send",
    );
  });
});

describe("event share preview metadata", () => {
  it("rewrites canonical and cover URLs to the branded event URL", () => {
    const result = rewriteEventMetadataUrls(
      '<meta property="og:image" content="https://wcooewcipvdciduvudjp.supabase.co/functions/v1/public-event/abc123/og" /><link rel="canonical" href="https://edge-runtime.supabase.com/functions/v1/public-event/abc123" />',
      "https://invytt.com/e/abc123",
    );

    expect(result).toContain('content="https://invytt.com/e/abc123/og"');
    expect(result).toContain('href="https://invytt.com/e/abc123"');
    expect(result).not.toContain("supabase.com/functions/v1/public-event/abc123");
  });
});

describe("event share proxy request headers", () => {
  it("passes on the guest's own IP so rate limits are per guest", () => {
    const headers = proxyRequestHeaders(new Headers({
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.7, 10.0.0.2",
      cookie: "private=1",
    }));

    expect(headers.get("x-forwarded-for")).toBe("203.0.113.7");
    expect(headers.get("content-type")).toBe("application/json");
    expect(headers.get("x-invytt-share-proxy")).toBe("1");
    expect(headers.get("cookie")).toBeNull();
  });

  it("falls back to x-real-ip, and sends no address when there is none", () => {
    expect(
      proxyRequestHeaders(new Headers({ "x-real-ip": "203.0.113.8" }))
        .get("x-forwarded-for"),
    ).toBe("203.0.113.8");
    expect(proxyRequestHeaders(new Headers()).has("x-forwarded-for")).toBe(false);
  });
});

describe("event share proxy response headers", () => {
  it("does not forward Supabase's HTML-blocking content security policy", () => {
    const headers = proxyResponseHeaders(new Headers({
      "content-security-policy": "default-src 'none'; sandbox",
      "content-type": "text/html; charset=utf-8",
    }));

    expect(headers.get("content-security-policy")).toBeNull();
    expect(headers.get("content-type")).toBe("text/html; charset=utf-8");
  });
});

describe("event share page caching", () => {
  it("allows short-lived CDN caching for successful document GETs", () => {
    expect(eventPageCacheControl({ method: "GET", path: ["abc123"], status: 200 }))
      .toBe("public, s-maxage=60, stale-while-revalidate=300");
  });

  it("keeps the usual window when the function sends its usual one", () => {
    expect(eventPageCacheControl({
      method: "GET",
      path: ["abc123"],
      status: 200,
      upstream: "public, max-age=30, stale-while-revalidate=300",
    })).toBe("public, s-maxage=60, stale-while-revalidate=300");
  });

  it("follows the function's shorter window near an event's start or end", () => {
    expect(eventPageCacheControl({
      method: "GET",
      path: ["abc123"],
      status: 200,
      upstream: "public, max-age=30, stale-while-revalidate=210",
    })).toBe("public, s-maxage=30, stale-while-revalidate=210");
    expect(eventPageCacheControl({
      method: "GET",
      path: ["abc123"],
      status: 200,
      upstream: "public, max-age=10, stale-while-revalidate=0",
    })).toBe("public, s-maxage=10, stale-while-revalidate=0");
    expect(eventPageCacheControl({
      method: "GET",
      path: ["abc123"],
      status: 200,
      upstream: "public, max-age=0, stale-while-revalidate=0",
    })).toBe("no-store");
  });

  it("does not cache actions, non-page paths, or error responses", () => {
    expect(eventPageCacheControl({ method: "POST", path: ["abc123"], status: 200 }))
      .toBeNull();
    expect(eventPageCacheControl({ method: "GET", path: ["otp-send"], status: 200 }))
      .toBeNull();
    expect(eventPageCacheControl({ method: "GET", path: ["abc123"], status: 404 }))
      .toBeNull();
  });
});
