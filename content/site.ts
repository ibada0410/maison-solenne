/**
 * Everything that names the house lives here. Rename the brand by editing this
 * file and the palette tokens in app/globals.css — nothing else hard-codes it.
 */

export const site = {
  name: "Solenne",
  legalName: "Maison Solenne",
  wordmark: "SOLENNE",
  tagline: "The art of becoming.",
  support: "Jewelry made to be lived in, and remembered.",
  description:
    "Maison Solenne — fine jewelry in gold and platinum, made by hand for the moments that become memories.",
  url: "https://maisonsolenne.example",
  locale: "en_PK",
  founded: "Lahore",
} as const;

export type NavChild = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  /** When present, the header opens an editorial panel instead of navigating. */
  panel?: {
    intro: string;
    columns: { heading: string; links: NavChild[] }[];
    featureSlot: string;
    featureLabel: string;
    featureHref: string;
  };
};

export const nav: NavItem[] = [
  {
    label: "Collections",
    href: "/collections",
    panel: {
      intro: "Five lines of thought, each with its own temperament.",
      columns: [
        {
          heading: "Signature",
          links: [
            { label: "Aurelia", href: "/collections/aurelia" },
            { label: "Tessera", href: "/collections/tessera" },
            { label: "Nocturne", href: "/collections/nocturne" },
          ],
        },
        {
          heading: "Everyday & rare",
          links: [
            { label: "Ligne", href: "/collections/ligne" },
            { label: "Solstice — one of one", href: "/collections/solstice" },
            { label: "View all collections", href: "/collections" },
          ],
        },
      ],
      featureSlot: "nav.feature",
      featureLabel: "The Aurelia Solitaire",
      featureHref: "/products/aurelia-solitaire",
    },
  },
  {
    label: "Jewelry",
    href: "/jewelry",
    panel: {
      intro: "By what it is, and what it is made of.",
      columns: [
        {
          heading: "By form",
          links: [
            { label: "Rings", href: "/jewelry?category=rings" },
            { label: "Necklaces", href: "/jewelry?category=necklaces" },
            { label: "Earrings", href: "/jewelry?category=earrings" },
            { label: "Bracelets", href: "/jewelry?category=bracelets" },
          ],
        },
        {
          heading: "By metal",
          links: [
            { label: "18k gold", href: "/jewelry?metal=gold" },
            { label: "Platinum 950", href: "/jewelry?metal=platinum" },
            { label: "Black rhodium", href: "/jewelry?metal=black-rhodium" },
          ],
        },
      ],
      featureSlot: "nav.feature.alt",
      featureLabel: "New — the Tessera Cuff",
      featureHref: "/products/tessera-cuff",
    },
  },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
];

export const footer = {
  note: "Made by hand in Lahore. Worn everywhere.",
  columns: [
    {
      heading: "Shop",
      links: [
        { label: "New", href: "/jewelry?sort=new" },
        { label: "Collections", href: "/collections" },
        { label: "Rings", href: "/jewelry?category=rings" },
        { label: "Necklaces", href: "/jewelry?category=necklaces" },
        { label: "Gift cards", href: "/account" },
      ],
    },
    {
      heading: "The House",
      links: [
        { label: "Our story", href: "/about" },
        { label: "Craft", href: "/about#craft" },
        { label: "Journal", href: "/journal" },
        { label: "Careers", href: "/journal" },
      ],
    },
    {
      heading: "Service",
      links: [
        { label: "Book an appointment", href: "/account" },
        { label: "Care & repair", href: "/journal/caring-for-gold" },
        { label: "Shipping & returns", href: "/journal" },
        { label: "Contact", href: "/account" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "/journal" },
    { label: "Terms", href: "/journal" },
    { label: "Accessibility", href: "/journal" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
} as const;
