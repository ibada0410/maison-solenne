# Imagery

The site currently ships with **interim photography from Unsplash**, downloaded
into `public/img/` and mapped to slots in `content/generated-images.json`.

## Licence

All files under `public/img/` are from [Unsplash](https://unsplash.com). The
[Unsplash Licence](https://unsplash.com/license) grants free use for commercial
and non-commercial projects, with no permission or attribution required
(attribution is appreciated).

Per-slot source links are in **`content/image-credits.json`** — each value is the
Unsplash photo page (`https://unsplash.com/photos/<id>`) where the photographer
is credited. Add visible credits to the site if you wish; none are required.

These are a placeholder-quality stand-in chosen fast from search results — the
backgrounds and lighting are not perfectly consistent. Replace them with a real,
art-directed shoot before launch. Each slot's intended shot is described in the
`note` field of `content/images.ts`.

## Re-running / changing

```bash
node scripts/fetch-stock.mjs            # fetch any missing files
node scripts/fetch-stock.mjs --force    # re-fetch everything
```

Edit the `PICKS` array in `scripts/fetch-stock.mjs` to swap an image (change the
Unsplash id), delete the stale file in `public/img/`, and re-run.

To drop in your own files instead: put them in `public/img/` and either set
`src` on the slot in `content/images.ts` or add `"<slot>": "/img/<file>"` to
`content/generated-images.json`.

## AI generation (alternative)

`GEMINI_API_KEY=xxx npm run gen:images` — prompts in `scripts/image-prompts.json`,
writes to the same `content/generated-images.json`.
