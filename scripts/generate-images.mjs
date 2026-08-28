#!/usr/bin/env node
/**
 * Generate the site's imagery from scripts/image-prompts.json.
 *
 *   GEMINI_API_KEY=... npm run gen:images          # all slots
 *   GEMINI_API_KEY=... npm run gen:images hero      # only slots containing "hero"
 *
 * Writes PNGs to public/img/ and records { slot: "/img/<file>.png" } in
 * content/generated-images.json, which content/images.ts layers over the
 * placeholders. Re-run any time; existing files are skipped unless --force.
 *
 * No key? The script exits cleanly and the struck placeholders stay in place.
 * Swap in a different provider by editing `generateOne()` below — it just has to
 * return PNG bytes for a prompt.
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const OUT_DIR = path.join(ROOT, "public", "img");
const MAP_FILE = path.join(ROOT, "content", "generated-images.json");
const PROMPTS_FILE = path.join(ROOT, "scripts", "image-prompts.json");

const KEY = process.env.GEMINI_API_KEY || process.env.IMAGE_API_KEY;
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const args = process.argv.slice(2);
const force = args.includes("--force");
const filter = args.find((a) => !a.startsWith("--"));

if (!KEY) {
  console.log(
    "No GEMINI_API_KEY / IMAGE_API_KEY set — nothing to generate.\n" +
      "The site keeps its placeholder frames. Get a free key at aistudio.google.com,\n" +
      "then: GEMINI_API_KEY=xxx npm run gen:images",
  );
  process.exit(0);
}

const exists = (p) =>
  access(p, constants.F_OK).then(
    () => true,
    () => false,
  );

async function generateOne(prompt, style) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`;
  const body = {
    contents: [{ parts: [{ text: `${prompt}. ${style}` }] }],
    generationConfig: { responseModalities: ["IMAGE"] },
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} — ${(await res.text()).slice(0, 300)}`);
  }
  const json = await res.json();
  const part = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) throw new Error("no image in response");
  return Buffer.from(part.inlineData.data, "base64");
}

async function main() {
  const { style, images } = JSON.parse(await readFile(PROMPTS_FILE, "utf8"));
  await mkdir(OUT_DIR, { recursive: true });
  const map = JSON.parse(await readFile(MAP_FILE, "utf8").catch(() => "{}"));

  const todo = images.filter((i) => !filter || i.slot.includes(filter));
  let made = 0;

  for (const item of todo) {
    const outPath = path.join(OUT_DIR, `${item.file}.png`);
    const rel = `/img/${item.file}.png`;
    if (!force && (await exists(outPath))) {
      map[item.slot] = rel;
      console.log(`· skip  ${item.slot} (exists)`);
      continue;
    }
    try {
      process.stdout.write(`↻ gen   ${item.slot} … `);
      const bytes = await generateOne(item.prompt, style);
      await writeFile(outPath, bytes);
      map[item.slot] = rel;
      made += 1;
      console.log(`ok (${(bytes.length / 1024) | 0} kB)`);
    } catch (err) {
      console.log(`FAILED — ${err.message}`);
    }
  }

  await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + "\n");
  console.log(`\nDone. ${made} new image(s). Wrote ${path.relative(ROOT, MAP_FILE)}.`);
  console.log("Review public/img/, then restart the dev server.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
