/** What the home page says, section by section. The FAQ lives in app/data.ts. */

import type { Stop } from "./Route";

export type Film = { wide: string; tall: string };

/** The app's two splash films at 0.6 speed, forward then back: a wide cut, and a tall one for phones. */
export const PARTY: Film = { wide: "/films/party-hd", tall: "/films/party-hd-phone" };
export const FRIENDS: Film = { wide: "/films/friends-hd", tall: "/films/friends-hd-phone" };

export const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

export const JOIN = "Get early access";

/** The story the page tells is one night, in the order it happens. Each section is a beat of it, named by its small label. */
export const STATEMENT = {
  label: "It starts in the group chat",
  lines: ["You said “I’ll host.”", "Then came the ten apps."],
  turn: "Or just Invytt.",
};

/** The ten tools the line above counts: what people plan with today. */
export const TOOLS = [
  "Google Sheets",
  "Vendor calls",
  "Group chat",
  "UPI requests",
  "Notes app",
  "Calendar",
  "WhatsApp polls",
  "Google Forms",
  "Shared albums",
  "Bill splitters",
] as const;

/** The six things a host handles, each with the question it starts as. `soon` is for what the app doesn’t do at launch. */
export const HANDLES: { name: string; asks: string; items: string[]; soon?: boolean }[] = [
  { name: "The plan", asks: "What’s left to do?", items: ["Checklist", "Fresh ideas", "Co-hosts"] },
  { name: "Invites", asks: "What do I send?", items: ["Fully customisable", "Your own photo", "One link"] },
  { name: "Guests", asks: "Who’s coming?", items: ["Live RSVPs", "Guest list", "Reminders"] },
  { name: "Vendors", asks: "Who do I call?", items: ["Caterers", "Decorators", "DJs"], soon: true },
  { name: "Mingling", asks: "Will they mingle?", items: ["Live games", "Live companion", "Who you met"] },
  { name: "Money", asks: "Who owes what?", items: ["One pot", "Everyone’s share", "Who has paid"] },
];

export const FLOW: Stop[] = [
  { label: "Create your event", running: "Picking a style", detail: "Made to look like you" },
  { label: "Invite and coordinate", running: "Sending one link", detail: "RSVPs and reminders" },
  { label: "Plan your supplies", running: "Counting heads", detail: "Sized to your guests" },
  { label: "Book your vendors", running: "", detail: "Coming soon", soon: true, ms: 1200 },
  { label: "Split the bills", running: "Adding it up", detail: "Everyone’s share" },
  { label: "Let Invytt handle the night", running: "Starting a game", detail: "Companion and games" },
];

/** Real photographs from Pexels: free for commercial use, no credit needed (pexels.com/license). */
const pexels = (id: number, h = 480) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=${h}`;

/** One night in five chapters. The headline is what a host gets out of it; the line names the part of the app that does it. */
export const FEATURES = [
  {
    when: "The invite",
    name: "Invites worth opening",
    line: "Your photo, your style, your words, even a song to set the mood.",
    img: pexels(8819448),
  },
  {
    when: "The replies",
    name: "Know who’s really coming",
    line: "Replies land live from one link, no app needed. One tap nudges whoever hasn’t answered.",
    img: pexels(7686379),
  },
  {
    when: "The prep",
    name: "Buy just enough, split it fairly",
    line: "Food and drinks sized to your guest list, a co-host to share the load, and one pot that shows who still owes.",
    img: pexels(6232531),
  },
  {
    when: "The night",
    name: "No one left standing alone",
    line: "A live companion tells shy guests who to talk to and how to start. Group games do the rest, so you enjoy your own party.",
    img: pexels(8551084),
  },
  {
    when: "The morning after",
    name: "The night ends. The memories stay.",
    line: "Everyone’s photos land in one shared album. The people you met stay on your profile.",
    img: pexels(12967045),
  },
];

/** Public events, as the app's Explore tab has them: by city, by day, by kind. Each kind lifts its own photos. */
export const EXPLORE = {
  title: ["Your city", "has plans", "for you"],
  line: "Not your turn to host? Find what’s on by day or neighbourhood, and join for free.",
  kinds: ["Parties", "Live shows", "Food nights", "Dance nights", "Film nights", "Runs and treks", "Workshops", "Book clubs", "Game nights"],
  /** Phones show the first five kinds and a photo of each. */
  onPhone: 5,
  /** The first is the large one behind the words. */
  photos: [
    { kind: 0, img: pexels(19508983, 526), alt: "Friends with their hands in the air at a party in India" },
    { kind: 1, img: pexels(30497160, 597), alt: "A crowd in front of a lit stage at night" },
    { kind: 2, img: pexels(36799070, 497), alt: "Breads and curries laid out on a patterned cloth" },
    { kind: 5, img: pexels(34797814, 635), alt: "A run club on a palm-lined road" },
    { kind: 6, img: pexels(36731565, 576), alt: "Two people making pottery side by side" },
    { kind: 3, img: pexels(17264037, 588), alt: "Dandiya sticks held together in a circle of hands" },
    { kind: 7, img: pexels(39031265, 602), alt: "Open books and coffee shared across a table" },
    { kind: 0, img: pexels(36729932, 620), alt: "Friends taking a selfie at a rooftop party" },
    { kind: 1, img: pexels(10078868, 660), alt: "A comedian at the microphone" },
    { kind: 2, img: pexels(18215050, 940), alt: "A cook at a street-food grill in Delhi" },
    { kind: 5, img: pexels(39972297, 560), alt: "Four trekkers cheering on a Himalayan ridge" },
    { kind: 3, img: pexels(20058061, 600), alt: "People dancing on a rooftop in saris and kurtas" },
    { kind: 8, img: pexels(8111370, 552), alt: "Friends around a table playing cards" },
    { kind: 4, img: pexels(4881680, 534), alt: "A film projected on a rooftop under string lights" },
  ],
};
