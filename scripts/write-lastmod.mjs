// Writes lastmod data at build time. Runtime must never touch node:fs
// (Cloudflare Worker has no real fs).
//
// Outputs:
//   data/catalog-lastmod.json   — fallback date (products.json mtime)
//   data/product-lastmod.json   — { productId: "YYYY-MM-DD" } from each
//                                 product's cover image file mtime, so the
//                                 sitemap carries per-page real dates instead
//                                 of one build-wide timestamp.
import { statSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.dirname(
  new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
);
const dataDir = path.join(root, "..", "data");
const publicDir = path.join(root, "..", "public");

const products = JSON.parse(
  readFileSync(path.join(dataDir, "products.json"), "utf-8"),
).products;

const mtime = statSync(path.join(dataDir, "products.json"))
  .mtime.toISOString()
  .slice(0, 10);
writeFileSync(
  path.join(dataDir, "catalog-lastmod.json"),
  JSON.stringify({ lastModified: mtime }, null, 2) + "\n",
);

const perProduct = {};
for (const p of products) {
  const cover = p.image || (p.images && p.images[0]) || "";
  if (!cover || !cover.startsWith("/")) {
    perProduct[p.id] = mtime;
    continue;
  }
  const file = path.join(publicDir, cover.replace(/^\//, ""));
  try {
    perProduct[p.id] = existsSync(file)
      ? statSync(file).mtime.toISOString().slice(0, 10)
      : mtime;
  } catch {
    perProduct[p.id] = mtime;
  }
}

writeFileSync(
  path.join(dataDir, "product-lastmod.json"),
  JSON.stringify(perProduct, null, 2) + "\n",
);

console.log("catalog lastModified:", mtime);
console.log("per-product lastmod entries:", Object.keys(perProduct).length);
