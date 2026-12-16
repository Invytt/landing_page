import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";

// next/font/local only runs inside Next's own build
vi.mock("next/font/local", () => ({ default: () => ({ variable: "f", className: "f" }) }));
vi.mock("@/components/site/SmoothScroll", () => ({ default: () => null }));

import Home from "@/app/page";
import { FAQ_GROUPS } from "@/app/data";
import { OPENING_KEY, OPENING_SCRIPT } from "@/lib/opening";
import { EXPLORE, FEATURES, FLOW, HANDLES, LINKS, STATEMENT, TOOLS } from "./content";

// jsdom has neither
class NoObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", NoObserver);
  for (const m of ["load", "pause"] as const) vi.spyOn(HTMLMediaElement.prototype, m).mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const text = (el: Element | null) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("the home page", () => {
  it("opens on the splash line, with one h1 and the way in", () => {
    const { container } = render(<Home />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(text(container.querySelector("h1"))).toBe("Every good plan starts with an invite");
    expect(container.querySelector("#hero-cta")).toHaveAttribute("href", "#tickets");
  });

  it("shows one film behind the headline, silently, with a still behind it", () => {
    const { container } = render(<Home />);
    const films = container.querySelector(".iv-hero .iv-films")!;
    const videos = films.querySelectorAll("video");
    expect(videos).toHaveLength(1);
    expect(videos[0].muted).toBe(true);
    expect(videos[0].loop).toBe(true);
    expect(films.querySelector("img")).toHaveAttribute("src", "/films/party-hd.webp");
  });

  it("has a target for every link that points into the page", () => {
    const { container } = render(<Home />);
    const ids = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1));
    expect(ids).toEqual(expect.arrayContaining(LINKS.map((l) => l.href.slice(1))));
    for (const id of new Set(ids)) expect(container.querySelector(`[id="${id}"]`), id).not.toBeNull();
    // linked from other pages and the sitemap
    for (const id of ["problem", "features", "how-it-works", "explore", "faq", "tickets"]) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("tells one night in order, from the invite to the morning after", () => {
    const { container } = render(<Home />);
    const rows = [...container.querySelectorAll("#features .iv-row h3 small")].map(text);
    expect(rows).toEqual(FEATURES.map((f, i) => `0${i + 1} · ${f.when}`));
    expect(rows[0]).toContain("The invite");
    expect(rows.at(-1)).toContain("The morning after");
    // the page ends by handing its first line back
    expect(text(container.querySelector("h1"))).toContain("invite");
    expect(text(container.querySelector("#tickets h2"))).toMatch(/^So, who are ?you inviting\?$/);
  });

  it("only counts what is there", () => {
    expect(STATEMENT.lines[1]).toContain("ten apps");
    expect(new Set(TOOLS).size).toBe(10);
  });

  it("opens and folds the phone menu", () => {
    render(<Home />);
    const burger = screen.getByRole("button", { name: "Open menu" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(burger);
    expect(burger).toHaveAttribute("aria-expanded", "true");
    expect(burger).toHaveAccessibleName("Close menu");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    expect(burger).toHaveFocus();
    fireEvent.click(burger);
    fireEvent.click(within(screen.getByRole("navigation", { name: "Primary" })).getByText("FAQ"));
    expect(burger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens one of the six things at a time", () => {
    render(<Home />);
    const rings = within(screen.getByRole("group", { name: "The six questions" })).getAllByRole("button");
    expect(rings).toHaveLength(6);
    const open = () => rings.filter((r) => r.getAttribute("aria-pressed") === "true");
    fireEvent.click(rings[5]);
    expect(open()).toEqual([rings[5]]);
    for (const it of HANDLES[5].items) expect(rings[5].parentElement!.querySelector(".iv-sun")).toHaveTextContent(it);
    fireEvent.keyDown(rings[5], { key: "ArrowRight" });
    expect(open()).toEqual([rings[0]]);
    expect(rings[0]).toHaveFocus();
    const sun = rings[0].parentElement!.querySelector(".iv-sun");
    expect(sun).not.toHaveTextContent("Coming soon");
    fireEvent.click(rings[HANDLES.findIndex((h) => h.name === "Vendors")]);
    expect(sun).toHaveTextContent("Coming soon");
  });

  it("walks the six steps, and only calls vendors coming soon", () => {
    const { container } = render(<Home />);
    const how = container.querySelector<HTMLElement>("#how-it-works")!;
    const steps = FLOW.map((s) => within(how).getByRole("button", { name: s.label }));
    expect(steps).toHaveLength(6);
    fireEvent.click(steps[2]);
    expect(steps[2]).toHaveAttribute("aria-current", "step");
    fireEvent.keyDown(steps[2], { key: "ArrowRight" });
    expect(steps[3]).toHaveAttribute("aria-current", "step");
    expect(steps[3]).toHaveFocus();
    expect(steps[1].closest("li")).toHaveAttribute("data-s", "done");
    expect(within(how).getAllByText("Coming soon")).toHaveLength(1);
    expect(steps[3].closest("li")).toHaveTextContent("Coming soon");
  });

  it("names the kinds of public event and lifts the photos of the one picked", () => {
    const { container } = render(<Home />);
    expect(text(container.querySelector("#explore h2"))).toBe("Your city has plans for you");
    const kinds = within(screen.getByRole("group", { name: "Kinds of public events" })).getAllByRole("button");
    expect(kinds).toHaveLength(EXPLORE.kinds.length);
    fireEvent.click(kinds[3]);
    expect(kinds[3]).toHaveAttribute("aria-pressed", "true");
    const lit = [...container.querySelectorAll(".iv-snap")].map((s) => s.hasAttribute("data-on"));
    expect(lit).toEqual(EXPLORE.photos.map((p) => p.kind === 3));
  });

  it("keeps every FAQ answer in the page and opens a topic at a time", () => {
    const { container } = render(<Home />);
    expect(container.querySelectorAll("#faq details")).toHaveLength(FAQ_GROUPS.flatMap((g) => g.items).length);
    const tabs = screen.getAllByRole("tab");
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveFocus();
    fireEvent.click(tabs[3]);
    expect(within(screen.getByRole("tabpanel")).getByText(FAQ_GROUPS[3].items[0].q)).toBeInTheDocument();
  });

  it("links the other pages from the foot", () => {
    const { container } = render(<Home />);
    const hrefs = [...container.querySelectorAll("footer a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["/help", "/privacy", "/terms"]));
  });
});

describe("the waitlist in the closing scene", () => {
  beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

  it("asks for a real address before sending anything", () => {
    render(<Home />);
    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "nope" } });
    fireEvent.submit(input.closest("form")!);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("says you are in once the list has you", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ success: true, message: "ok" }), { status: 201 }));
    render(<Home />);
    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "host@example.com" } });
    fireEvent.submit(input.closest("form")!);
    await waitFor(() => expect(screen.getByRole("button", { name: "You’re in" })).toBeDisabled());
  });
});

describe("the opening", () => {
  const root = document.documentElement;
  const decide = (calm = false) => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: calm && q.includes("reduced-motion"), addEventListener() {}, removeEventListener() {} }));
    new Function(OPENING_SCRIPT)();
    return root.dataset.intro;
  };
  const clear = () => {
    for (const k of ["intro", "opening", "lite"]) delete root.dataset[k];
    sessionStorage.clear();
    history.replaceState(null, "", "/");
  };
  beforeEach(clear);
  afterEach(clear);

  it("plays once a visit, on the home page, for those who want motion", () => {
    vi.useFakeTimers();
    expect(decide()).toBe("1");
    // the page shows itself if its own script never comes
    vi.advanceTimersByTime(5000);
    expect(root.dataset.intro).toBeUndefined();
    expect(root.dataset.opening).toBeUndefined();
    vi.useRealTimers();

    expect(decide(true)).toBeUndefined();
    root.dataset.lite = "1";
    expect(decide()).toBeUndefined();
    delete root.dataset.lite;
    history.replaceState(null, "", "/#faq");
    expect(decide()).toBeUndefined();
    history.replaceState(null, "", "/help");
    expect(decide()).toBeUndefined();
    history.replaceState(null, "", "/");
    sessionStorage.setItem(OPENING_KEY, "1");
    expect(decide()).toBeUndefined();
  });

  it("uncovers the page when it cannot be drawn", () => {
    vi.useFakeTimers();
    root.dataset.intro = root.dataset.opening = "1";
    render(<Home />);
    vi.advanceTimersByTime(2000);
    expect(root.dataset.intro).toBeUndefined();
    expect(root.dataset.opening).toBe("in");
    vi.advanceTimersByTime(2000);
    expect(root.dataset.opening).toBeUndefined();
    vi.useRealTimers();
  });
});
