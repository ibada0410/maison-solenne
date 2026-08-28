import type { Product } from "./types";

const img = (slug: string, n: number) => `product.${slug}.${n}`;
const imgs = (slug: string, count = 3) =>
  Array.from({ length: count }, (_, i) => img(slug, i + 1));

const RING_SIZES = ["6", "7", "8", "9"];
const BRACELET_SIZES = ["Small", "Medium", "Large"];
const CHAIN_LENGTHS = ['16"', '18"', '20"'];

export const products: Product[] = [
  // ── Aurelia ──────────────────────────────────────────────────────────────
  {
    slug: "aurelia-solitaire",
    name: "Aurelia Solitaire",
    collection: "aurelia",
    category: "rings",
    fineness: "750",
    price: 2_400_000,
    metal: "18k yellow gold",
    stones: "1.20ct natural brilliant diamond",
    line: "The house ring.",
    description:
      "A single brilliant diamond sits low and forward in a four-claw setting filed almost to nothing, so the stone reads first and the gold only holds it. The band tapers as it meets the finger. It is meant to be worn every day, and it is built for that.",
    details: [
      "18k solid yellow gold, hand-finished",
      "1.20ct natural diamond, G colour, VS clarity",
      "Four-claw setting, 2.1mm tapered band",
      "Hallmarked and registered to the wearer",
    ],
    sizes: RING_SIZES,
    images: imgs("aurelia-solitaire", 4),
    featured: true,
  },
  {
    slug: "aurelia-eternity-band",
    name: "Aurelia Eternity Band",
    collection: "aurelia",
    category: "rings",
    fineness: "750",
    price: 1_180_000,
    metal: "18k white gold",
    stones: "1.05ct natural diamonds, full pavé",
    line: "A ring of light, all the way round.",
    description:
      "Sixteen brilliant diamonds set in a channel that runs the full circumference, each one seated by hand so the line never breaks. Worn alone, or stacked against the Solitaire.",
    details: [
      "18k solid white gold",
      "1.05ct total, sixteen matched brilliants",
      "Shared-claw channel, 2.4mm",
      "Sized to the wearer; not resizable after setting",
    ],
    sizes: RING_SIZES,
    images: imgs("aurelia-eternity-band"),
  },
  {
    slug: "aurelia-pendant",
    name: "Aurelia Pendant",
    collection: "aurelia",
    category: "necklaces",
    fineness: "750",
    price: 780_000,
    metal: "18k yellow gold",
    stones: "0.40ct natural brilliant diamond",
    line: "One stone, on a thread of gold.",
    description:
      "A single diamond held in a rub-over setting so smooth it catches nothing, on a fine cable chain that disappears against the skin. The pendant slides; it never sits crooked.",
    details: [
      "18k solid yellow gold",
      "0.40ct natural diamond, rub-over set",
      "Adjustable cable chain, 16 to 18 inches",
      "Lobster clasp, hallmarked",
    ],
    sizes: CHAIN_LENGTHS,
    images: imgs("aurelia-pendant"),
  },
  {
    slug: "aurelia-studs",
    name: "Aurelia Studs",
    collection: "aurelia",
    category: "earrings",
    fineness: "750",
    price: 650_000,
    metal: "18k white gold",
    stones: "0.60ct total, natural brilliant diamonds",
    line: "The pair you never take off.",
    description:
      "Two brilliant diamonds, matched for colour and cut, set close to the ear in a low three-claw mount. Weighted so they sit upright through the day.",
    details: [
      "18k solid white gold",
      "0.60ct total weight, matched pair",
      "Three-claw setting, post and butterfly",
      "Supplied in a boxed pair",
    ],
    images: imgs("aurelia-studs", 2),
  },

  // ── Tessera ──────────────────────────────────────────────────────────────
  {
    slug: "tessera-cuff",
    name: "Tessera Cuff",
    collection: "tessera",
    category: "bracelets",
    fineness: "750",
    price: 1_900_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "Architecture for the wrist.",
    description:
      "Flat gold links, each one milled with a sharp inside edge, hinged so the cuff moves like a single plane and closes with a concealed clasp. It has real weight. That is the point.",
    details: [
      "18k solid yellow gold, 62 grams",
      "Milled flat links, concealed box clasp with safety",
      "Hand-assembled over three days",
      "Interior engraving on request",
    ],
    sizes: BRACELET_SIZES,
    images: imgs("tessera-cuff", 4),
    featured: true,
  },
  {
    slug: "tessera-collar",
    name: "Tessera Collar",
    collection: "tessera",
    category: "necklaces",
    fineness: "750",
    price: 2_800_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "Worn open at the collar.",
    description:
      "The cuff's language taken to the throat — graduated flat links that lie against the collarbone and hold their shape without falling flat. Substantial, and quiet about it.",
    details: [
      "18k solid yellow gold, 88 grams",
      "Graduated links, 14mm at centre",
      "Concealed clasp, figure-eight safety",
      "Fitted length 15.5 inches",
    ],
    images: imgs("tessera-collar"),
  },
  {
    slug: "tessera-signet",
    name: "Tessera Signet",
    collection: "tessera",
    category: "rings",
    fineness: "750",
    price: 890_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "A blank page, in gold.",
    description:
      "A modern signet: a canted rectangular face with a chamfered edge, left plain or struck with a mark of your choosing. Solid, not hollowed — it wears down the way stone does, slowly.",
    details: [
      "18k solid yellow gold",
      "13 x 11mm canted face",
      "Bespoke engraving, hand-cut",
      "Allow four weeks for engraved orders",
    ],
    sizes: RING_SIZES,
    images: imgs("tessera-signet"),
  },
  {
    slug: "tessera-drops",
    name: "Tessera Drops",
    collection: "tessera",
    category: "earrings",
    fineness: "750",
    price: 1_100_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "Two links, and gravity.",
    description:
      "A short drop of two hinged links that swing a little as you move and throw hard-edged light. Lever backs, so they stay put.",
    details: [
      "18k solid yellow gold",
      "34mm drop, hinged",
      "Lever-back fittings",
      "Sold as a pair",
    ],
    images: imgs("tessera-drops"),
  },

  // ── Nocturne ─────────────────────────────────────────────────────────────
  {
    slug: "nocturne-drop-earrings",
    name: "Nocturne Drop Earrings",
    collection: "nocturne",
    category: "earrings",
    fineness: "750",
    price: 980_000,
    metal: "18k gold, black rhodium",
    stones: "Grey spinel, 2.8ct total",
    line: "Light, held back.",
    description:
      "Faceted grey spinel on a blackened gold thread. The rhodium is worked into the metal, not sprayed on top, so the colour stays true at the edges where jewelry usually wears bright.",
    details: [
      "18k gold with hand-worked black rhodium",
      "Grey spinel, 2.8ct total, matched",
      "42mm drop, hook fitting with keeper",
      "Re-plating included for life",
    ],
    images: imgs("nocturne-drop-earrings"),
    featured: true,
  },
  {
    slug: "nocturne-line-bracelet",
    name: "Nocturne Line Bracelet",
    collection: "nocturne",
    category: "bracelets",
    fineness: "750",
    price: 1_350_000,
    metal: "18k gold, black rhodium",
    stones: "Deep blue sapphire, 1.9ct total",
    line: "A row of dark stones, close to the pulse.",
    description:
      "A tennis bracelet in reverse: blackened settings, deep sapphires that only show their colour when they catch a light directly. Flexible along its whole length.",
    details: [
      "18k gold, black rhodium finish",
      "Blue sapphire, 1.9ct total, 22 stones",
      "Box clasp with double safety",
      "7 inches, links removable",
    ],
    images: imgs("nocturne-line-bracelet"),
  },
  {
    slug: "nocturne-dome-ring",
    name: "Nocturne Dome Ring",
    collection: "nocturne",
    category: "rings",
    fineness: "750",
    price: 740_000,
    metal: "18k gold, black rhodium",
    stones: "Onyx, single cabochon",
    line: "A full stop.",
    description:
      "A high onyx cabochon in a blackened bezel, polished to a level shine that reads almost liquid. Nothing else on the hand needs to happen.",
    details: [
      "18k gold, black rhodium",
      "Onyx cabochon, 12mm",
      "Bezel set, domed 6mm shank",
      "Re-polishing on request",
    ],
    sizes: RING_SIZES,
    images: imgs("nocturne-dome-ring"),
  },

  // ── Ligne ────────────────────────────────────────────────────────────────
  {
    slug: "ligne-fine-chain",
    name: "Ligne Fine Chain",
    collection: "ligne",
    category: "necklaces",
    fineness: "750",
    price: 320_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "The one that goes with the others.",
    description:
      "A 1mm cable chain in solid gold, soldered link by link so it never kinks. Made to layer under everything else, or to wear on its own and mean it.",
    details: [
      "18k solid yellow gold, 1mm",
      "Every link soldered closed",
      "Adjustable 16 to 18 inches",
      "Spring-ring clasp",
    ],
    sizes: CHAIN_LENGTHS,
    images: imgs("ligne-fine-chain", 2),
  },
  {
    slug: "ligne-huggie",
    name: "Ligne Huggie",
    collection: "ligne",
    category: "earrings",
    fineness: "750",
    price: 180_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "On in the dark, off for nothing.",
    description:
      "A small solid hoop that sits tight to the lobe with a hinged, click-shut fitting. The pair you sleep in.",
    details: [
      "18k solid yellow gold",
      "9mm outer diameter, 2mm profile",
      "Hinged snap fitting",
      "Sold as a pair",
    ],
    images: imgs("ligne-huggie", 2),
  },
  {
    slug: "ligne-stacking-band",
    name: "Ligne Stacking Band",
    collection: "ligne",
    category: "rings",
    fineness: "750",
    price: 240_000,
    metal: "18k yellow gold",
    stones: "None",
    line: "One, or five.",
    description:
      "A 1.6mm half-round band with a soft-brushed finish that catches fingerprints less and light more. Buy one. You will come back for the rest.",
    details: [
      "18k solid yellow gold",
      "1.6mm half-round, brushed finish",
      "Comfort-fit interior",
      "Resizable within one size",
    ],
    sizes: RING_SIZES,
    images: imgs("ligne-stacking-band", 2),
  },

  // ── Solstice ─────────────────────────────────────────────────────────────
  {
    slug: "solstice-riviere",
    name: "Solstice Rivière",
    collection: "solstice",
    category: "necklaces",
    fineness: "950",
    price: 4_500_000,
    metal: "Platinum 950",
    stones: "Natural diamonds, 11.4ct total",
    line: "Made once.",
    description:
      "Forty-one graduated brilliants in platinum, each in its own fine collet, strung so the necklace pours rather than hangs. Drawn for one commission and set by one hand. It will not be made again.",
    details: [
      "Platinum 950",
      "11.4ct total, forty-one graduated brilliants",
      "Individually collet-set, articulated backing",
      "One of one — shown by appointment",
    ],
    images: imgs("solstice-riviere", 4),
    featured: true,
  },
];

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const featuredProducts = (): Product[] => products.filter((p) => p.featured);

export const productsInCollection = (slug: string): Product[] =>
  products.filter((p) => p.collection === slug);
