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

## Admin panel

`/admin` is a password-gated CMS for everything on the site — products,
collections, journal, site text & navigation, imagery, and an inbox for the
site's forms. It stores data in **Supabase** (Postgres + Storage).

- **No setup needed to run:** without Supabase env vars the storefront serves
  the content in `content/seed/*.json` and `/admin` is read-only.
- **To enable editing:** follow **[`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)** —
  create a free project, run `supabase/schema.sql`, set four env vars
  (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`,
  `ADMIN_SESSION_SECRET` — see `.env.example`).
- Edits are live on the next page load: `app/(store)/layout.tsx` sets
  `dynamic = "force-dynamic"` and every page reads through `lib/data/`.
  `proxy.ts` gates `/admin` and `/api/admin`.

## What the brand is

The house name, tagline, nav and footer are editable in **`/admin` → Site &
navigation** (stored in Supabase). The committed defaults live in
**`content/site.ts`** → frozen into `content/seed/site.json`. Palette tokens are
in **`app/globals.css`** (`:root`) — still code.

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
app/
  (store)/           the storefront (own layout: chrome + force-dynamic)
  admin/             the CMS — (panel)/ pages + login; own layout/CSS
  api/admin/         CRUD route handlers (zod-validated, service-role writes)
  api/contact/       public: site forms → messages table
  globals.css        design tokens + base + utilities
proxy.ts             gates /admin and /api/admin (Next 16 middleware)
components/
  home/ site/ product/ cart/ media/ anim/ ui/   storefront components
  admin/             ProductForm, CollectionForm, JournalForm, SiteForm,
                     MediaLibrary, MessagesInbox, shared ui.tsx
content/
  types.ts           shared types (the anchor)
  *.ts               editable seed source
  seed/*.json        frozen baseline (fallback + first-boot insert)
lib/
  data/              async accessors + writers (Supabase + seed fallback)
  images/            client-safe manifest resolver + context
  auth.ts            signed session cookie   schemas.ts   api.ts
  cart gsap motion utils scroll-lock
scripts/             export-seed.ts, fetch-stock.mjs, generate-images.mjs
supabase/schema.sql  run once in the Supabase SQL editor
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
