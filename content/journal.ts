import type { JournalEntry } from "./types";

export const journal: JournalEntry[] = [
  {
    slug: "crafted-in-light",
    title: "Crafted in light",
    dek: "A morning at the bench, where a ring is mostly waiting.",
    category: "Craft",
    date: "2026-07-18",
    readingMinutes: 6,
    heroSlot: "journal.crafted-in-light.hero",
    body: [
      {
        type: "p",
        text: "The bench faces north. Every jeweler's bench worth the name faces north, because north light does not move much through the day and does not lie about colour. A stone that looks clean under a lamp will show its inclusions here by ten in the morning.",
      },
      {
        type: "p",
        text: "Most of setting a diamond is not touching the diamond. It is filing a claw down to the last tenth of a millimetre it can survive, checking it against the light, filing again. The stone goes in near the end, and it goes in once.",
      },
      {
        type: "quote",
        text: "You are not making the light. You are getting out of its way.",
        who: "Anwar, head setter",
      },
      {
        type: "p",
        text: "When it is right, the metal seems to step back. The Aurelia setting is built to reach that point and then stop — no gallery, no under-bezel, nothing decorative on the parts no one sees, because those parts are where weight hides and weight is what you feel when you wear it every day.",
      },
    ],
  },
  {
    slug: "caring-for-gold",
    title: "Living with gold",
    dek: "What wears, what doesn't, and what to leave alone.",
    category: "Craft",
    date: "2026-06-02",
    readingMinutes: 4,
    heroSlot: "journal.caring-for-gold.hero",
    body: [
      {
        type: "p",
        text: "Solid 18k gold does not tarnish. It scratches, and those scratches settle over a year or two into a soft, even sheen that most people come to prefer. If you want the first-day shine back, we will re-polish any Solenne piece for you, for as long as you own it.",
      },
      {
        type: "h",
        text: "The short version",
      },
      {
        type: "p",
        text: "Take rings off before the gym and the garden. Keep pieces apart in the box so they don't file each other. Warm water, a soft brush, dry with a cloth. Leave pavé and pearls to us.",
      },
      {
        type: "quote",
        text: "A piece that looks used is not damaged. It is yours.",
      },
    ],
  },
  {
    slug: "on-grey-spinel",
    title: "On grey spinel",
    dek: "The stone Nocturne is built around, and why it isn't a diamond.",
    category: "Stones",
    date: "2026-05-11",
    readingMinutes: 5,
    heroSlot: "journal.on-grey-spinel.hero",
    body: [
      {
        type: "p",
        text: "Grey spinel has no marketing behind it, which is part of why we like it. It is a hard, singly-refractive stone with a metallic, almost graphite cast that goes cool or warm depending on the light it is standing in.",
      },
      {
        type: "p",
        text: "Against black rhodium it stops behaving like a gemstone and starts behaving like a piece of polished steel — until it turns, catches a direct light, and briefly shows a colour. That one moment is the whole design brief for the Nocturne drops.",
      },
      {
        type: "quote",
        text: "It is a stone that rewards attention and ignores everyone else.",
      },
    ],
  },
  {
    slug: "the-first-piece",
    title: "The first piece",
    dek: "On buying jewelry for a reason, and jewelry for no reason at all.",
    category: "Portrait",
    date: "2026-04-20",
    readingMinutes: 7,
    heroSlot: "journal.the-first-piece.hero",
    body: [
      {
        type: "p",
        text: "People arrive at the studio with an occasion — an anniversary, a birth, a promotion, a goodbye. The occasion matters, but it is rarely what they leave talking about. They leave talking about the weight of the thing in the hand.",
      },
      {
        type: "p",
        text: "There is also the other kind of visit: someone who has decided, quietly and on a Tuesday, that they would like to own one good thing. No occasion. Those are our favourite afternoons.",
      },
      {
        type: "quote",
        text: "Objects of meaning, designed for the moments that become memories.",
      },
      {
        type: "p",
        text: "Either way, the piece outlasts the reason for it. That is the job.",
      },
    ],
  },
];

export const journalBySlug = (slug: string): JournalEntry | undefined =>
  journal.find((j) => j.slug === slug);
