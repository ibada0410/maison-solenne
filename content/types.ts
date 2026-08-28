export type ImageSlot = {
  /**
   * Path under /public once a real photograph exists (e.g. "/img/hero-aurelia.avif").
   * While null, the site renders a struck generative placeholder for this slot.
   */
  src: string | null;
  /** Always required — describes the intended photograph for alt text and the shoot brief. */
  alt: string;
  /** Art direction note for the photographer / image generation. */
  note: string;
  aspect: "portrait" | "landscape" | "square" | "wide";
  credit?: string;
  license?: string;
};

export type CollectionSlug =
  | "aurelia"
  | "tessera"
  | "nocturne"
  | "ligne"
  | "solstice";

export type Collection = {
  slug: CollectionSlug;
  name: string;
  eyebrow: string;
  tagline: string;
  description: string;
  heroSlot: string;
  order: number;
};

export type ProductCategory = "rings" | "necklaces" | "earrings" | "bracelets";

export type Product = {
  slug: string;
  name: string;
  collection: CollectionSlug;
  category: ProductCategory;
  fineness: "750" | "950" | "925";
  /** Integer PKR. */
  price: number;
  metal: string;
  stones: string;
  /** Short editorial line shown under the name. */
  line: string;
  /** One paragraph, present tense, sensory. */
  description: string;
  details: string[];
  sizes?: string[];
  /** Image slot keys, first is the lead. */
  images: string[];
  /** Marks it for the homepage featured sequence. */
  featured?: boolean;
};

export type JournalEntry = {
  slug: string;
  title: string;
  dek: string;
  category: "Craft" | "The House" | "Stones" | "Portrait";
  date: string; // ISO
  readingMinutes: number;
  heroSlot: string;
  /** Structured body: paragraphs and pull quotes. */
  body: Array<
    | { type: "p"; text: string }
    | { type: "quote"; text: string; who?: string }
    | { type: "h"; text: string }
  >;
};
