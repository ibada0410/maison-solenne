#!/usr/bin/env node
/**
 * One-time: download a curated set of Unsplash photos into public/img/ and wire
 * them to image slots in content/generated-images.json.
 *
 *   node scripts/fetch-stock.mjs           # download missing
 *   node scripts/fetch-stock.mjs --force   # re-download all
 *
 * Unsplash License: free for commercial and non-commercial use, no permission
 * or attribution required (attribution appreciated — photographer pages are at
 * unsplash.com/photos/<id>). These are interim; replace with a real shoot when
 * ready by dropping files in public/img/ and editing content/images.ts.
 */
import { writeFile, mkdir, readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const OUT = path.join(ROOT, "public", "img");
const MAP = path.join(ROOT, "content", "generated-images.json");
const force = process.argv.includes("--force");

// aspect presets → Unsplash crop params
const AR = {
  wide: "w=1680&h=1050&fit=crop&crop=entropy",
  landscape: "w=1600&h=1200&fit=crop&crop=entropy",
  portrait: "w=1200&h=1500&fit=crop&crop=entropy",
  square: "w=1300&h=1300&fit=crop&crop=entropy",
};

/** [ slot, output basename, unsplash id, aspect ] */
const PICKS = [
  // hero + menu features
  ["hero.primary", "hero-primary", "photo-1605100804763-247f67b3557e", "wide"],
  ["hero.detail", "hero-detail", "photo-1611955167811-4711904bb9f8", "wide"],
  ["nav.feature", "nav-feature", "photo-1610109108120-7aeac1ae2c1f", "portrait"],
  ["nav.feature.alt", "nav-feature-alt", "photo-1716537817238-13298c24016f", "portrait"],
  ["signature.intro", "signature-intro", "photo-1585960622850-ed33c41d6418", "portrait"],

  // homepage collection showcase (crossfade frames)
  ["showcase.frame.1", "showcase-1", "photo-1543294001-f7cd5d7fb516", "wide"],
  ["showcase.frame.2", "showcase-2", "photo-1679156271456-d6068c543ee7", "wide"],
  ["showcase.frame.3", "showcase-3", "photo-1705575518997-82a71bcc75a2", "wide"],

  // craft film + about craft grid
  ["craft.gold", "craft-gold", "photo-1578126074574-909c6b532009", "wide"],
  ["craft.stone", "craft-stone", "photo-1599707367072-cd6ada2bc375", "wide"],
  ["craft.craft", "craft-craft", "photo-1750233894887-8d57739e8dd6", "wide"],
  ["craft.time", "craft-time", "photo-1772442125267-7640b4b5f2fe", "wide"],

  // brand story + campaign
  ["story.portrait", "story-portrait", "photo-1633934542430-0905ccb5f050", "portrait"],
  ["story.atelier", "story-atelier", "photo-1715374033196-0ff662284a7e", "landscape"],
  ["campaign.spread", "campaign-spread", "photo-1731406322264-dac59f83828b", "wide"],

  // collection heroes
  ["collection.aurelia.hero", "collection-aurelia", "photo-1701777696655-17fb18395ccc", "wide"],
  ["collection.tessera.hero", "collection-tessera", "photo-1679156271456-d6068c543ee7", "wide"],
  ["collection.nocturne.hero", "collection-nocturne", "photo-1718312267099-0ce997d594e8", "wide"],
  ["collection.ligne.hero", "collection-ligne", "photo-1630233888150-e2e0c6aac3d9", "wide"],
  ["collection.solstice.hero", "collection-solstice", "photo-1742627032795-1dfb552448ce", "wide"],

  // journal heroes
  ["journal.crafted-in-light.hero", "journal-crafted", "photo-1573998648748-fa6ef521cdf9", "wide"],
  ["journal.caring-for-gold.hero", "journal-caring", "photo-1689367436629-1d288f1e23b6", "wide"],
  ["journal.on-grey-spinel.hero", "journal-spinel", "photo-1721919850259-2a15f09caeb2", "wide"],
  ["journal.the-first-piece.hero", "journal-firstpiece", "photo-1742240439165-60790db1ee93", "wide"],

  // product leads
  ["product.aurelia-solitaire.1", "p-aurelia-solitaire", "photo-1605100804763-247f67b3557e", "portrait"],
  ["product.aurelia-eternity-band.1", "p-aurelia-band", "photo-1610109108120-7aeac1ae2c1f", "portrait"],
  ["product.aurelia-pendant.1", "p-aurelia-pendant", "photo-1633555234296-657a18d8b81a", "portrait"],
  ["product.aurelia-studs.1", "p-aurelia-studs", "photo-1638734205377-f21045bf6ebe", "portrait"],
  ["product.tessera-cuff.1", "p-tessera-cuff", "photo-1716537817238-13298c24016f", "portrait"],
  ["product.tessera-collar.1", "p-tessera-collar", "photo-1611591437281-460bfbe1220a", "portrait"],
  ["product.tessera-signet.1", "p-tessera-signet", "photo-1689367436442-76c859315008", "portrait"],
  ["product.tessera-drops.1", "p-tessera-drops", "photo-1693212793204-bcea856c75fe", "portrait"],
  ["product.nocturne-drop-earrings.1", "p-nocturne-drops", "photo-1693213085235-ea6deadf8cee", "portrait"],
  ["product.nocturne-line-bracelet.1", "p-nocturne-bracelet", "photo-1705575518997-82a71bcc75a2", "portrait"],
  ["product.nocturne-dome-ring.1", "p-nocturne-ring", "photo-1786840320115-3b40c58badba", "portrait"],
  ["product.ligne-fine-chain.1", "p-ligne-chain", "photo-1630233888150-e2e0c6aac3d9", "portrait"],
  ["product.ligne-huggie.1", "p-ligne-huggie", "photo-1665159882377-385d68d2bdff", "portrait"],
  ["product.ligne-stacking-band.1", "p-ligne-band", "photo-1655707063513-a08dad26440e", "portrait"],
  ["product.solstice-riviere.1", "p-solstice-riviere", "photo-1721103418939-5112f0ccfac8", "portrait"],

  // a few second angles
  ["product.aurelia-solitaire.2", "p-aurelia-solitaire-2", "photo-1611955167811-4711904bb9f8", "square"],
  ["product.tessera-cuff.2", "p-tessera-cuff-2", "photo-1740567389909-b36e9cadbef9", "square"],
  ["product.nocturne-drop-earrings.2", "p-nocturne-drops-2", "photo-1701087728998-2ae55652b309", "square"],
  ["product.solstice-riviere.2", "p-solstice-riviere-2", "photo-1721103418312-b0057a8c31c2", "square"],
];

const exists = (p) => access(p, constants.F_OK).then(() => true, () => false);

async function main() {
  await mkdir(OUT, { recursive: true });
  const map = JSON.parse(await readFile(MAP, "utf8").catch(() => "{}"));
  const credits = {};
  let ok = 0;
  let fail = 0;

  for (const [slot, file, id, ar] of PICKS) {
    const rel = `/img/${file}.jpg`;
    const dest = path.join(OUT, `${file}.jpg`);
    credits[slot] = `https://unsplash.com/photos/${id.replace("photo-", "")}`;
    if (!force && (await exists(dest))) {
      map[slot] = rel;
      console.log(`· ${slot} (have it)`);
      continue;
    }
    const url = `https://images.unsplash.com/${id}?q=80&fm=jpg&${AR[ar]}`;
    try {
      const res = await fetch(url, { headers: { "user-agent": "maison-solenne/setup" } });
      if (!res.ok) throw new Error(`${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 3000) throw new Error("suspiciously small");
      await writeFile(dest, buf);
      map[slot] = rel;
      ok += 1;
      console.log(`✓ ${slot}  →  ${rel}  (${(buf.length / 1024) | 0} kB)`);
    } catch (e) {
      fail += 1;
      console.log(`✗ ${slot}  —  ${e.message}`);
    }
  }

  await writeFile(MAP, JSON.stringify(map, null, 2) + "\n");
  await writeFile(
    path.join(ROOT, "content", "image-credits.json"),
    JSON.stringify(credits, null, 2) + "\n",
  );
  console.log(`\n${ok} downloaded, ${fail} failed. Updated content/generated-images.json.`);
  console.log("Restart the dev server to see them.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
