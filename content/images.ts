import type { ImageSlot } from "./types";
import { products } from "./products";
import { collections, collectionName } from "./collections";
import generated from "./generated-images.json";

/**
 * The image manifest — one entry per visual slot in the site.
 *
 * While `src` is null the site renders a struck generative placeholder (see
 * components/media/Artwork.tsx) and uses `alt` for assistive text. Drop a real
 * file into /public and set `src` to swap a single slot; nothing else changes.
 *
 * The `note` on each entry is the art direction for that frame — it doubles as
 * the brief for a photo shoot or for scripts/generate-images.mjs.
 */

const HOUSE_LOOK =
  "Warm north light, near-black or warm-ivory ground, deep shadow, no props, shallow depth of field, gold reads warm not brassy, absolutely no visible brand marks.";

const EDITORIAL_IMAGES: Record<string, ImageSlot> = {
  "hero.primary": {
    src: null,
    alt: "An 18k gold ring with a single brilliant diamond, half in shadow, lit from one side.",
    note: `Hero. The Aurelia Solitaire, macro, filling most of the frame, resting on stone. One hard light from the left rakes across the diamond. Lower third falls to black for the headline. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "hero.detail": {
    src: null,
    alt: "Extreme close-up of the same diamond, facets filling the frame.",
    note: `The zoom target for the hero-to-section transition. Same ring, pushed in until the table facet fills the frame. Must cut seamlessly from hero.primary. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "nav.feature": {
    src: null,
    alt: "The Aurelia Solitaire photographed from above on warm ivory.",
    note: `Menu panel feature. Aurelia Solitaire, top-down, generous negative space around it. ${HOUSE_LOOK}`,
    aspect: "portrait",
  },
  "nav.feature.alt": {
    src: null,
    alt: "The Tessera Cuff standing on its edge, catching hard light.",
    note: `Menu panel feature. Tessera Cuff on edge, architectural, strong single shadow. ${HOUSE_LOOK}`,
    aspect: "portrait",
  },
  "signature.intro": {
    src: null,
    alt: "A hand wearing the Aurelia Solitaire, resting against dark fabric.",
    note: `Signature Collection intro. Editorial, not a product shot — a hand at rest, ring present but not centred, mood over detail. Asymmetric crop, room on the right for type. ${HOUSE_LOOK}`,
    aspect: "portrait",
  },
  "showcase.frame.1": {
    src: null,
    alt: "The Aurelia line laid out as a group on stone.",
    note: `Homepage collection showcase, frame 1 of 3 (crossfades). Aurelia grouping, warm gold, warm ivory ground. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "showcase.frame.2": {
    src: null,
    alt: "The Tessera cuff and collar together, hard-edged, on a grey surface.",
    note: `Showcase frame 2. Tessera grouping, cooler, architectural shadow. Must register with frame 1's composition so the crossfade lands. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "showcase.frame.3": {
    src: null,
    alt: "Nocturne pieces on black, barely lit.",
    note: `Showcase frame 3. Nocturne grouping on near-black, single low light. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "craft.gold": {
    src: null,
    alt: "Molten and worked gold, macro, glowing at the edges.",
    note: `Craft film, panel GOLD. Macro of raw or freshly poured gold, texture and heat. Fills frame. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "craft.stone": {
    src: null,
    alt: "A loose brilliant diamond held in setting tweezers under raking light.",
    note: `Craft film, panel STONE. Single stone, tweezers, north light, inclusions honestly visible. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "craft.craft": {
    src: null,
    alt: "A setter's hands filing a claw on a ring held in a pin vice.",
    note: `Craft film, panel CRAFT. Hands and tools, motion blur acceptable, bench in soft focus behind. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "craft.time": {
    src: null,
    alt: "A finished ring set down on a worn leather bench skin.",
    note: `Craft film, panel TIME. The finished piece at rest on a well-used bench. Quiet, resolved. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "story.portrait": {
    src: null,
    alt: "A person seen from behind at a window, wearing the Tessera Collar.",
    note: `Brand story. Editorial portrait, natural light, jewelry incidental to the mood. Real, unposed. ${HOUSE_LOOK}`,
    aspect: "portrait",
  },
  "story.atelier": {
    src: null,
    alt: "The north-facing bench with tools laid out, no people.",
    note: `Brand story secondary. The empty atelier bench, documentary, honest clutter. ${HOUSE_LOOK}`,
    aspect: "landscape",
  },
  "campaign.spread": {
    src: null,
    alt: "Full-bleed campaign image: two hands, several Solenne pieces stacked, against deep shadow.",
    note: `Editorial campaign spread — the fashion-magazine moment. Full bleed, dramatic, close. Reads as a campaign, not a catalogue. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "journal.crafted-in-light.hero": {
    src: null,
    alt: "North light falling across a jeweler's bench.",
    note: `Journal hero. The bench, the light, a piece in progress. Documentary. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "journal.caring-for-gold.hero": {
    src: null,
    alt: "A gold band with a year of soft surface scratches, held to the light.",
    note: `Journal hero. Honest close-up of gently worn gold — patina, not damage. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "journal.on-grey-spinel.hero": {
    src: null,
    alt: "Loose grey spinel on black, one stone catching colour.",
    note: `Journal hero. Grey spinel, metallic cast, one stone turned to the light. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
  "journal.the-first-piece.hero": {
    src: null,
    alt: "A ring box open on a table in a quiet room.",
    note: `Journal hero. An open box, domestic light, no hands. The moment before or after. ${HOUSE_LOOK}`,
    aspect: "wide",
  },
};

// Per-collection art-direction shorthand for generated product frames.
const COLLECTION_NOTE: Record<string, string> = {
  aurelia: "warm yellow/white gold, brilliant diamonds, warm ivory ground",
  tessera: "heavy flat-link gold, hard edges, single architectural shadow, grey ground",
  nocturne: "black rhodium and dark stones on near-black, one low light",
  ligne: "fine, light, minimal, warm ivory ground, lots of air",
  solstice: "platinum and graduated diamonds, museum lighting, deep black ground",
};

function collectionSlots(): Record<string, ImageSlot> {
  const out: Record<string, ImageSlot> = {};
  for (const c of collections) {
    out[c.heroSlot] = {
      src: null,
      alt: `${c.name} — ${c.tagline}`,
      note: `${c.name} collection hero. ${c.description} ${
        COLLECTION_NOTE[c.slug] ?? ""
      }. ${HOUSE_LOOK}`,
      aspect: "wide",
    };
  }
  return out;
}

function productSlots(): Record<string, ImageSlot> {
  const out: Record<string, ImageSlot> = {};
  for (const p of products) {
    const look = COLLECTION_NOTE[p.collection] ?? "";
    p.images.forEach((slot, i) => {
      const lead = i === 0;
      out[slot] = {
        src: null,
        alt: lead
          ? `${p.name} — ${p.metal}${p.stones !== "None" ? `, ${p.stones}` : ""}.`
          : `${p.name}, detail ${i + 1}.`,
        note: lead
          ? `${p.name} lead image. Single piece, centred, three-quarter view, ${look}. ${HOUSE_LOOK}`
          : `${p.name} detail ${i + 1}. ${
              i === 1 ? "Alternate angle / on the body." : "Macro of the setting or clasp."
            } ${look}. ${HOUSE_LOOK}`,
        aspect: lead ? "portrait" : "square",
      };
    });
  }
  return out;
}

const BASE_IMAGES: Record<string, ImageSlot> = {
  ...collectionSlots(),
  ...productSlots(),
  ...EDITORIAL_IMAGES,
};

/**
 * `npm run gen:images` / `node scripts/fetch-stock.mjs` (or a real photo shoot)
 * fill content/generated-images.json with `{ "<slot>": "/img/<file>" }`. Those
 * paths win over the placeholders. Any override key not already in the manifest
 * is still honoured (with a generic entry) so the JSON alone can add imagery.
 */
const overrides = generated as Record<string, string>;
export const IMAGES: Record<string, ImageSlot> = { ...BASE_IMAGES };
for (const [slot, src] of Object.entries(overrides)) {
  IMAGES[slot] = IMAGES[slot]
    ? { ...IMAGES[slot], src }
    : { src, alt: "Maison Solenne", note: `Added via override: ${slot}`, aspect: "landscape" };
}

const FALLBACK: ImageSlot = {
  src: null,
  alt: "Maison Solenne",
  note: "No manifest entry — placeholder.",
  aspect: "landscape",
};

export function getImage(slot: string): ImageSlot {
  return IMAGES[slot] ?? FALLBACK;
}

/** Count of slots still awaiting a real photograph — surfaced in the README/build notes. */
export function pendingImageCount(): number {
  return Object.values(IMAGES).filter((i) => i.src === null).length;
}

export { collectionName };
