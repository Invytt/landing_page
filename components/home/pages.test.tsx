import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// next/font/local only runs inside Next's own build
vi.mock("next/font/local", () => ({ default: () => ({ variable: "f", className: "f" }) }));

import Help from "@/app/help/page";
import Privacy from "@/app/privacy/page";
import Terms from "@/app/terms/page";

// jsdom has none
class NoObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", NoObserver);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("help, privacy and terms", () => {
  it.each([
    ["Help & FAQ", Help, "/help"],
    ["Privacy Policy", Privacy, "/privacy"],
    ["Terms of Service", Terms, "/terms"],
  ])("%s marks its own tab, lists its sections and leads home", (title, Page, href) => {
    const { container } = render(<Page />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(container.querySelector('.iv-topics [aria-current="page"]')).toHaveAttribute("href", href);
    const heads = container.querySelectorAll("#legal-article h2");
    expect(container.querySelectorAll('.iv-toc nav a')).toHaveLength(heads.length);
    expect(container.querySelector(".iv-mark")).toHaveAttribute("href", "/");
    expect(container.querySelector(".iv-bar .iv-btn")).toHaveAttribute("href", "/#tickets");
  });
});
