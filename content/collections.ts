import type { Collection, CollectionSlug } from "./types";

export const collections: Collection[] = [
  {
    slug: "aurelia",
    name: "Aurelia",
    eyebrow: "The signature",
    tagline: "Light, given form.",
    description:
      "The line the house is known for. Brilliant diamonds held close to warm gold, cut so the stone does the talking and the setting nearly disappears. Designed with intention. Made to be remembered.",
    heroSlot: "collection.aurelia.hero",
    order: 1,
  },
  {
    slug: "tessera",
    name: "Tessera",
    eyebrow: "Architectural",
    tagline: "Built, link by link.",
    description:
      "Gold worked into geometry — flat links, sharp returns, a weight that sits like a small building on the wrist. Tessera is jewelry you can feel thinking.",
    heroSlot: "collection.tessera.hero",
    order: 2,
  },
  {
    slug: "nocturne",
    name: "Nocturne",
    eyebrow: "After dark",
    tagline: "For the second half of the evening.",
    description:
      "Black rhodium over gold, onyx, grey spinel, a single deep sapphire. Nocturne absorbs light rather than throwing it, and reads as a whisper across a room.",
    heroSlot: "collection.nocturne.hero",
    order: 3,
  },
  {
    slug: "ligne",
    name: "Ligne",
    eyebrow: "Every day",
    tagline: "The pieces you forget you're wearing.",
    description:
      "Fine chains, small studs, a band that stacks. Ligne is the quiet baseline of a collection — the jewelry that goes on in the dark and comes off for nothing.",
    heroSlot: "collection.ligne.hero",
    order: 4,
  },
  {
    slug: "solstice",
    name: "Solstice",
    eyebrow: "One of one",
    tagline: "Made once, for one wrist.",
    description:
      "The high jewelry of the house. Each Solstice piece is drawn, argued over, and set by a single pair of hands, then never made again. Shown by appointment.",
    heroSlot: "collection.solstice.hero",
    order: 5,
  },
];

export const collectionBySlug = (slug: string): Collection | undefined =>
  collections.find((c) => c.slug === slug);

export const collectionName = (slug: CollectionSlug): string =>
  collections.find((c) => c.slug === slug)?.name ?? slug;
