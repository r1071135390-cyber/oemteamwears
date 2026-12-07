// Keeps the "last updated" dates that the sitemap publishes. Runtime must
// never touch node:fs (Cloudflare Worker has no real fs).
//
// Outputs (committed source files, not build artefacts):
//   data/catalog-lastmod.json   — date of the last catalog-wide change
//                                 (listings, legacy category pages)
//   data/product-lastmod.json   — { productId: "YYYY-MM-DD" }
//
// The dates are recorded here rather than read from file mtimes: a git clone
// (Cloudflare Workers Builds, another machine) gives every file the checkout
// time, which would date every page to the build day. A normal build only
// adds an entry for a new product (its first build day) and drops products
// that are gone. Existing dates change only when asked for:
//
//   node scripts/write-lastmod.mjs --touch soccer-2137 basketball-1857
//   node scripts/write-lastmod.mjs --touch all            # every product
//   node scripts/write-lastmod.mjs --touch catalog        # catalog-wide
//   node scripts/write-lastmod.mjs --touch soccer-2137 --date 2026-12-03
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.dirname(
  new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
);
const dataDir = path.join(root, "..", "data");

const args = process.argv.slice(2);
const touch = [];
let date = new Date().toISOString().slice(0, 10);
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--touch") {
    while (args[i + 1] && !args[i + 1].startsWith("--")) touch.push(args[++i]);
  } else if (args[i] === "--date") {
    date = args[++i];
  } else {
    console.error(`write-lastmod: unknown argument ${args[i]}`);
    process.exit(1);
  }
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
  console.error(`write-lastmod: invalid date "${date}", expected YYYY-MM-DD`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const products = JSON.parse(
  readFileSync(path.join(dataDir, "products.json"), "utf-8"),
).products;

const catalogFile = path.join(dataDir, "catalog-lastmod.json");
const productFile = path.join(dataDir, "product-lastmod.json");
const readJson = (file, fallback) =>
  existsSync(file) ? JSON.parse(readFileSync(file, "utf-8")) : fallback;

const catalog = readJson(catalogFile, { lastModified: today });
const stored = readJson(productFile, {});
const perProduct = {};
const known = new Set();
for (const p of products) {
  known.add(p.id);
  perProduct[p.id] = stored[p.id] ?? today;
}
const touched = [];
if (touch.includes("catalog")) {
  catalog.lastModified = date;
  touched.push("catalog");
}
for (const id of touch) {
  if (id === "catalog") continue;
  if (id === "all") {
    for (const key of Object.keys(perProduct)) perProduct[key] = date;
    touched.push("all products");
  } else if (known.has(id)) {
    perProduct[id] = date;
    touched.push(id);
  } else {
    console.error(`write-lastmod: unknown product id "${id}"`);
    process.exit(1);
  }
}

const catalogJson = JSON.stringify(catalog, null, 2) + "\n";
const productJson = JSON.stringify(perProduct, null, 2) + "\n";
// Leave both files untouched when nothing changed.
const unchanged = (file, json) => existsSync(file) && readFileSync(file, "utf-8") === json;
if (!unchanged(catalogFile, catalogJson)) writeFileSync(catalogFile, catalogJson);
if (!unchanged(productFile, productJson)) writeFileSync(productFile, productJson);

const added = products.filter((p) => !stored[p.id]).length;
const removed = Object.keys(stored).filter((id) => !known.has(id)).length;
console.log(`catalog lastModified: ${catalog.lastModified}`);
console.log(
  `per-product lastmod entries: ${Object.keys(perProduct).length}` +
    ` (new: ${added}, removed: ${removed}, dated ${date}: ${touched.length})`,
);
