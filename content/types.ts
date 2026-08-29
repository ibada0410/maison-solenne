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

/** Collections are user-editable in the admin panel, so this is an open string.
 *  The baseline set is aurelia / tessera / nocturne / ligne / solstice. */
export type CollectionSlug = string;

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

export type JournalCategory = "Craft" | "The House" | "Stones" | "Portrait";

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string; who?: string }
  | { type: "h"; text: string };

export type JournalEntry = {
  slug: string;
  title: string;
  dek: string;
  category: JournalCategory;
  date: string; // ISO
  readingMinutes: number;
  heroSlot: string;
  /** Structured body: paragraphs, headings and pull quotes. */
  body: JournalBlock[];
};

/* ── Site settings ──────────────────────────────────────────────────────── */

export type SiteMeta = {
  name: string;
  legalName: string;
  wordmark: string;
  tagline: string;
  support: string;
  description: string;
  url: string;
  locale: string;
  founded: string;
};

export type NavChild = { label: string; href: string };

export type NavPanel = {
  intro: string;
  columns: { heading: string; links: NavChild[] }[];
  featureSlot: string;
  featureLabel: string;
  featureHref: string;
};

export type NavItem = {
  label: string;
  href: string;
  panel?: NavPanel;
};

export type FooterColumn = { heading: string; links: NavChild[] };

export type FooterConfig = {
  note: string;
  columns: FooterColumn[];
  legal: NavChild[];
  social: NavChild[];
};

export type SiteConfig = {
  site: SiteMeta;
  nav: NavItem[];
  footer: FooterConfig;
};

/* ── Messages (admin inbox) ────────────────────────────────────────────── */

export type MessageKind = "appointment" | "newsletter" | "contact";

export type Message = {
  id: string;
  kind: MessageKind;
  payload: Record<string, string>;
  read: boolean;
  createdAt: string;
};

export type ImageManifest = Record<string, ImageSlot>;
