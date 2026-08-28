# Maison Solenne

A premium jewelry storefront — cinematic scroll, editorial layout, restrained
motion. Next.js App Router, GSAP + ScrollTrigger, Lenis, Framer Motion.

Commerce is **front-end only**: the bag persists to `localStorage`; there is no
payment backend. "Concierge checkout" is a stub.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + typecheck
npm run lint       # eslint
```

Node 22+ (`.nvmrc`).

## What the brand is

Everything that names the house is in **`content/site.ts`** and the palette
tokens in **`app/globals.css`** (`:root`). Change those two files to rename or
re-skin — nothing else hard-codes "Solenne" or the colours.

- **Type** — Bodoni Moda (display), Fraunces (editorial serif), Hanken Grotesk
  (UI). Self-hosted via `next/font`, configured in `app/fonts.ts`.
- **Palette** — obsidian / warm ivory / soft stone / muted champagne. Gold is a
  hairline and a state, never a fill.
- **Signature** — the *assay mark* (`components/ui/AssayMark.tsx`): a struck row
  of hallmark punches used as the structural spine (section labels, product
  specs, footer).
- **Motion contract** — one easing and four durations in `lib/motion.ts`, mirrored
  in `app/globals.css`. Everything animates through shared primitives
  (`components/anim/`). `prefers-reduced-motion` disables Lenis, all scroll-scrub,
  the cursor light and magnetic buttons; `@media (scripting: none)` shows every
  reveal.

## Structure

```
app/                 routes (App Router). template.tsx = page cross-fade.
  globals.css        design tokens + base + utilities
components/
  home/              the 10 homepage sections
  site/              Header, Footer, MobileMenu, PageIntro
  product/           ProductCard, Catalogue (PLP filters), AddToBag
  cart/              CartDrawer, BagView
  media/             Artwork (the one image primitive) + PlaceholderArt
  anim/              Reveal, Headline (line-mask)
  ui/                AssayMark, Magnetic, ArrowLink, SectionMark
content/             products, collections, journal, site, images (manifest)
lib/                 cart (zustand), gsap, motion, utils, scroll-lock
hooks/               useInView, useMediaQuery, usePrefersReducedMotion
scripts/             generate-images.mjs + image-prompts.json
```

## Images

All slots currently render a struck placeholder. To put real imagery in, see
**`THIRD_PARTY_IMAGES.md`**. Short version:

```bash
GEMINI_API_KEY=xxx npm run gen:images     # writes public/img/*, updates content/generated-images.json
```

or drop files in `public/img/` and set `src` in `content/images.ts`. Every slot's
`note` is its shoot brief.

## Notes for the next developer

- Pinned scroll sections (`CollectionShowcase`, `ProductRail`, `CraftFilm`) use
  GSAP `ScrollTrigger` + `pin`. They fall back to plain stacked layouts under
  reduced motion / coarse pointer.
- The cursor light and magnetic buttons are fine-pointer only.
- `content/generated-images.json` is committed as `{}`; the generation script and
  a real shoot both write into it.
