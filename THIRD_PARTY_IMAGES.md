# Imagery

**Status: no third-party images are in this repository yet.**

Every image slot currently renders a generated, struck placeholder (see
`components/media/PlaceholderArt.tsx`). Nothing here is copied stock photography.

## Slots

`content/images.ts` is the single manifest. Each entry has an `alt` (assistive
text) and a `note` (the art direction / shoot brief for that exact frame). Run
this to see how many slots still need a real photograph:

```
node -e "import('./content/images.ts').then(m => console.log(m.pendingImageCount(), 'slots pending'))"
```

(or just read the manifest — every `src: null` is pending.)

## Filling the slots

1. **A real shoot** — shoot to the `note` on each slot, export to
   `public/img/<name>.avif` (or `.webp`/`.jpg`), then set `src` in
   `content/images.ts`, or add `"<slot>": "/img/<name>.avif"` to
   `content/generated-images.json`.

2. **AI generation** — `GEMINI_API_KEY=xxx npm run gen:images`. Prompts live in
   `scripts/image-prompts.json`; the script writes files to `public/img/` and
   records the mapping in `content/generated-images.json`. Add product-detail
   slots to the prompts file as needed.

3. **Licensed stock, as an interim** — if you place any third-party image in
   `public/img/`, record it in the table below with source, licence, and
   attribution before shipping.

| File | Source | Licence | Attribution | Notes |
| ---- | ------ | ------- | ----------- | ----- |
| _(none yet)_ | | | | |
