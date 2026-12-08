// Records the pixel size of every product image so ProductGallery can
// reserve a box with the real aspect ratio (no letterbox, no layout shift).
// Runtime must never touch node:fs or image files (Cloudflare Worker).
//
// Output: data/image-sizes.json  { "/images/products/x.jpg": [width, height] }
// Images missing from the file fall back to a square box, so rerun after
// adding products:
//   node scripts/write-image-sizes.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.dirname(
  new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
);
const repo = path.join(root, "..");
const sharp = createRequire(path.join(repo, "package.json"))("sharp");

const products = JSON.parse(
  readFileSync(path.join(repo, "data", "products.json"), "utf-8"),
).products;

const srcs = new Set();
for (const p of products) {
  for (const src of p.images ?? []) if (src) srcs.add(src);
  if (p.image) srcs.add(p.image);
}

const outFile = path.join(repo, "data", "image-sizes.json");
const sizes = {};
const started = Date.now();
for (const src of srcs) {
  const md = await sharp(path.join(repo, "public", src)).metadata();
  sizes[src] = [md.width, md.height];
}
const json = JSON.stringify(sizes, null, 0) + "\n";
if (!existsRead(outFile, json)) writeFileSync(outFile, json);

function existsRead(file, content) {
  try {
    return readFileSync(file, "utf-8") === content;
  } catch {
    return false;
  }
}

const ratios = Object.values(sizes).map(([w, h]) => w / h);
const min = Math.min(...ratios).toFixed(2);
const max = Math.max(...ratios).toFixed(2);
console.log(
  `image sizes: ${srcs.size} images written to data/image-sizes.json ` +
    `(ratio w/h ${min} to ${max}, ${Math.round((Date.now() - started) / 1000)}s)`,
);
