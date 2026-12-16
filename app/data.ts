import { LAUNCH_DATE_LABEL, LAUNCH_TARGET } from "@/lib/launch";

export const COMPANY = {
  legalName: "INVYTT PRIVATE LIMITED",
  email: "support@invytt.com",
  year: "2026",
};

export const EVENT = {
  name: "Invytt",
  tagline: "The all-in-one platform for hosting events.",
  dateLabel: "Coming soon",
  year: "2026",
  city: "India",
  dateRange: "Launching 2026",
  hours: "",
  venue: "",
  address: "",
  // Derived from launch_date.json — change the date/time there, not here.
  target: LAUNCH_TARGET,
  price: "Free to start",
};

export const MARQUEE = [
  "Founding-host badge",
  "Early-bird discount on vendor bookings",
  "Priority access to vetted vendors",
  "Exclusive invites to Invytt events",
];

// Repurposed for the "Who it's for" cards — everyday hosts and the events they throw.
export type Speaker = { name: string; role: string; img: string };

export const SPEAKERS: Speaker[] = [
  { name: "Sakshi", role: "Birthday bash for Sakshi", img: "/img1.webp" },
  { name: "The Mehtas", role: "Housewarming for The Mehtas", img: "/img2.webp" },
  { name: "The Sharmas", role: "Rooftop Diwali for The Sharmas", img: "/img3.webp" },
  { name: "The Crew", role: "Friday game night", img: "/img4.webp" },
  { name: "Riya & Karan", role: "Anniversary dinner for two", img: "/img5.webp" },
  { name: "Priya", role: "Baby shower event", img: "/img6.webp" },
];

// The FAQ, grouped by topic. The five original answers are kept word for word;
// FAQ (flat) feeds the FAQPage structured data in app/layout.tsx.
export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; label: string; tint: string; items: FaqItem[] };

// Every answer here is checked against what the app does in V1. Not in it yet,
// so not promised: replying over WhatsApp, plus-ones, payments, vendors.
export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "basics",
    label: "The basics",
    tint: "#CDBEF7",
    items: [
      {
        q: "What is Invytt?",
        a: "An app for hosting anything from a dinner for six to Diwali for thirty. Send the invite, see who's coming, plan the supplies, split the bills and run the night, all in one place.",
      },
      {
        q: "How is it different from group chats and spreadsheets?",
        a: "Everything is connected. Your guest count sizes the shopping list, the shopping list goes into the group pot, and the pot works out who owes what. No copying between ten tools.",
      },
      {
        q: "How much does it cost?",
        a: "Nothing. This first version is completely free, and we never ask for card or bank details.",
      },
      {
        q: "When and where are you launching?",
        a: `In India, on ${LAUNCH_DATE_LABEL}.`,
      },
      {
        q: "Which phones does it work on?",
        a: "Hosts use the Invytt app on iPhone and Android. Guests can reply from any phone or laptop browser.",
      },
    ],
  },
  {
    id: "hosting",
    label: "Hosting",
    tint: "#FFD6A5",
    items: [
      {
        q: "How long does it take to set up an event?",
        a: "A few minutes. Name it, set the date and place, pick an invite style, and share the link.",
      },
      {
        q: "What can I change on the invite?",
        a: "Nearly everything: the cover photo, the style, the lettering of the title and your own words. You can even add a song from Spotify.",
      },
      {
        q: "Can I host private and public events?",
        a: "Both. Private events are only for the people you invite. Public ones show up in Explore for others to join, and joining is free.",
      },
      {
        q: "How does Invytt know how much to buy?",
        a: "It suggests items for your kind of event, with quantities for your guest count and a rough price for each. You choose what goes on the list and tick things off as you get them.",
      },
      {
        q: "Can I plan with co-hosts?",
        a: "Yes. Make any guest a co-host when you invite people, and they can manage the guest list, the supplies and the reminders with you.",
      },
    ],
  },
  {
    id: "guests",
    label: "Your guests",
    tint: "#8FD9B6",
    items: [
      {
        q: "Do my guests need to download the app to RSVP?",
        a: "No. You share one link, and they reply from any browser. No app, no account, no password.",
      },
      {
        q: "How does replying from the link work?",
        a: "They see your invite with the date, the place and who's hosting, pick Going, Maybe or Can't, and confirm their number with a code sent on WhatsApp.",
      },
      {
        q: "What if someone hasn't replied?",
        a: "You can see who's still pending, and one tap reminds everyone you invited in the app who hasn't answered yet.",
      },
      {
        q: "Can I keep my address private?",
        a: "Yes. You can hide the location from people who join by link, and hide your guest list too.",
      },
      {
        q: "What if a guest is already on Invytt?",
        a: "They can reply in the app or from the link. Once they confirm their number, the RSVP is linked to their account.",
      },
    ],
  },
  {
    id: "party",
    label: "At the party",
    tint: "#FF9A5C",
    items: [
      {
        q: "What happens when the event goes live?",
        a: "Two things open up inside the event: a live companion to chat with, and a games room. Guests and hosts each get their own companion.",
      },
      {
        q: "What does the companion do?",
        a: "It helps people mingle. Guests can ask who to talk to or for an icebreaker. Hosts can ask how to get people talking, or for a quick group activity.",
      },
      {
        q: "What games are there, and who can start one?",
        a: "Eight: Find your match, Guest bingo, Pair-up roulette, Two truths and a lie, Who's most likely, Hot takes, Quick trivia and Tap race. Anyone who's going can start one, and everyone plays from their own phone.",
      },
      {
        q: "How do I remember who I met?",
        a: "Scan the QR code on the back of their profile card. The meet shows on both your profiles, with the event you met at.",
      },
      {
        q: "Where do all the photos go?",
        a: "Into the event's photo dump. Everyone there can add theirs, and save the ones they like to their phone.",
      },
    ],
  },
  {
    id: "money",
    label: "Money",
    tint: "#F6C1D0",
    items: [
      {
        q: "Can I split costs with my guests?",
        a: "Yes. Add what was spent and who paid, then split it equally or between the people you pick.",
      },
      {
        q: "How do I see who still owes?",
        a: "The group pot shows the total, each person's share and who owes whom. Mark a payment as settled and their balance goes to zero.",
      },
      {
        q: "Does the money go through Invytt?",
        a: "No. The pot only does the maths. You pay each other however you usually do, by UPI or cash.",
      },
      {
        q: "Can I book vendors in the app?",
        a: "Not yet. Caterers, decorators, DJs and more are coming soon.",
      },
    ],
  },
];

export const FAQ: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);

// ── The five pillars. Titles match the app's feature names. ─────────────────
export type Pillar = {
  n: string;
  title: string;
  body: string;
  tint: string;
  screen: "rsvp" | "inventory" | "templates" | "vendors" | "planning";
  soon?: boolean;
};

export const PILLARS: Pillar[] = [
  {
    n: "01",
    title: "Guest RSVP Management",
    body: "Invites, guest lists, RSVPs, reminders, and cost-splitting, all in one dashboard.",
    tint: "#CDBEF7",
    screen: "rsvp",
  },
  {
    n: "02",
    title: "Smart Inventory Management",
    body: "AI sizes food, drink, and supplies to your guest count, then tracks who brings what and what it costs.",
    tint: "#8FD9B6",
    screen: "inventory",
  },
  {
    n: "03",
    title: "Invitation Design & Templates",
    body: "Customisable invites that feel personal, ready in minutes.",
    tint: "#FFD6A5",
    screen: "templates",
  },
  {
    n: "04",
    title: "Vendor Marketplace",
    body: "Find and book caterers, decorators, photographers, DJs, and more, with verified reviews.",
    tint: "#BFDDFB",
    screen: "vendors",
    soon: true,
  },
  {
    n: "05",
    title: "Party Planning Management",
    body: "Tasks, timelines, and budgets in one place, shared with your co-hosts.",
    tint: "#F6C1D0",
    screen: "planning",
  },
];

// ── The five steps. ──────────────────────────────────────────────────────────
export type Step = {
  n: string;
  title: string;
  body: string;
  tint: string;
  screen: "create" | "share" | "inventory" | "vendors" | "split";
  soon?: boolean;
};

export const STEPS: Step[] = [
  {
    n: "1",
    title: "Create your event",
    body: "Pick a template, set the date and venue, design your invite. Ready in minutes.",
    tint: "#FFD6A5",
    screen: "create",
  },
  {
    n: "2",
    title: "Invite & coordinate",
    body: "Share one link, track RSVPs, and remind whoever hasn't replied.",
    tint: "#CDBEF7",
    screen: "share",
  },
  {
    n: "3",
    title: "Plan your supplies",
    body: "Let AI size your food, drink, and supply list to your final guest count, and assign who brings what.",
    tint: "#8FD9B6",
    screen: "inventory",
  },
  {
    n: "4",
    title: "Book your vendors",
    body: "Browse vetted caterers, decorators, photographers, and DJs, then book and pay in the app.",
    tint: "#BFDDFB",
    screen: "vendors",
    soon: true,
  },
  {
    n: "5",
    title: "Split the bill",
    body: "Collect contributions and split costs with guests. No more midnight UPI requests.",
    tint: "#F6C1D0",
    screen: "split",
  },
];

// The eight live games, named as in the app.
export const GAMES = [
  { title: "Find your match", blurb: "Find who holds your other half", meta: "4+ · 5 min", tint: "#CDBEF7" },
  { title: "Guest bingo", blurb: "Fill your card with real people", meta: "3+ · 10 min", tint: "#8FD9B6" },
  { title: "Pair-up roulette", blurb: "Spin, get paired, go chat", meta: "4+ · 4 min a round", tint: "#FFD6A5" },
  { title: "Two truths and a lie", blurb: "Spot the lie in each story", meta: "3–20 · 10 min", tint: "#F6C1D0" },
  { title: "Who\u2019s most likely", blurb: "Vote for who fits the prompt", meta: "3+ · 5 min", tint: "#BFDDFB" },
  { title: "Hot takes", blurb: "Agree or disagree, then debate", meta: "3+ · 5 min", tint: "#FF9A5C" },
  { title: "Quick trivia", blurb: "5 questions, points for speed", meta: "2+ · 3 min", tint: "#CDBEF7" },
  { title: "Tap race", blurb: "Wait for green, then tap", meta: "2+ · 1 min", tint: "#8FD9B6" },
];

// The ten tools a host juggles today (the problem scene).
export const TOOLS = [
  "Group chat",
  "Spreadsheet",
  "UPI requests",
  "Notes app",
  "Calendar",
  "Invite maker",
  "Google Form",
  "Vendor calls",
  "Reminders",
  "Photo album",
];

// ── Guests who don't mingle, and the icebreakers that fix it ──────────────────
// Game names, prompts and bingo squares are the app's own (Invytt Games).
export const MINGLE_PAINS = [
  {
    title: "Same circles all night",
    body: "People stay with whoever they came with. Everyone else in the room stays a stranger.",
  },
  {
    title: "The host does every introduction",
    body: "You spend your own party walking people over to each other.",
  },
  {
    title: "Quiet guests leave early",
    body: "Anyone who only knows you runs out of people to talk to.",
  },
];

export type Icebreaker = {
  id: "match" | "bingo" | "roulette" | "truths" | "ice" | "room";
  title: string;
  body: string;
  /** what it is in the app, and for how many */
  meta: string;
  tint: string;
};

export const ICEBREAKERS: Icebreaker[] = [
  {
    id: "match",
    title: "Find your match",
    body: "Everyone gets half a coloured shape. Find whoever holds the other half, and you both get a question to start on.",
    meta: "Invytt Games · 4+ · 5 min",
    tint: "#CDBEF7",
  },
  {
    id: "bingo",
    title: "Guest bingo",
    body: "Fill your card with real people. Scan their profile code for a square and you're both marked as met.",
    meta: "Invytt Games · 3+ · 10 min",
    tint: "#8FD9B6",
  },
  {
    id: "roulette",
    title: "Pair-up roulette",
    body: "Spin, get paired with someone new, and go chat. A new partner every round.",
    meta: "Invytt Games · 4+ · 4 min a round",
    tint: "#FFD6A5",
  },
  {
    id: "truths",
    title: "Two truths and a lie",
    body: "Everyone shares three facts about themselves. The room votes on the lie and learns the stories.",
    meta: "Invytt Games · 3–20 · 10 min",
    tint: "#F6C1D0",
  },
  {
    id: "ice",
    title: "Break the ice",
    body: "Guests ask the party companion in the chat for an icebreaker, an opener, or who to talk to next.",
    meta: "Party companion · for guests",
    tint: "#BFDDFB",
  },
  {
    id: "room",
    title: "Work the room",
    body: "Hosts get live tips to get guests mingling, and a quick group activity when the room goes quiet.",
    meta: "Host companion · for hosts",
    tint: "#FF9A5C",
  },
];

/** Squares from the app's Guest bingo pack. */
export const BINGO_SQUARES = [
  "Has been to Goa",
  "Plays an instrument",
  "Speaks 3 languages",
  "Can cook biryani",
  "Night owl",
  "Has a pet",
  "Met the host at work",
  "Drinks chai daily",
  "Loves spicy food",
];
