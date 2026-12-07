import rawData from "@/data/products.json";
import styleCodeOverrides from "@/data/style-code-overrides.json";
const styleCodeOverridesById = styleCodeOverrides as Record<string, string>;
import { categoryBySlug, categoryByZh, categories } from "./site";
import { englishName, styleCodeOf } from "./naming";
import {
  racketRedirectSlugs,
  sportPages,
  taxonomyOf,
  typePageBySlug,
} from "./taxonomy";
import type { Category, Product, RawProduct } from "./types";

const rawProducts = (rawData as unknown as { products: RawProduct[] }).products;

/** Collapse accidentally duplicated words in imported copy ("Sports Sports Pants"). */
function dedupeConsecutiveWords(text: string): string {
  const words = text.split(/\s+/);
  const kept: string[] = [];
  for (const word of words) {
    if (
      word.length > 2 &&
      kept.length > 0 &&
      kept[kept.length - 1].toLowerCase() === word.toLowerCase()
    ) {
      continue;
    }
    kept.push(word);
  }
  return kept.join(" ");
}

/**
 * "乒羽网系列" mixes badminton / table tennis / generic racket-sports items.
 * Refine by product-name keywords; the generic tail stays in racket-sports.
 * Lookahead excludes generic "乒乓球羽毛球网球运动服" listings, which name
 * every sport and are kept in racket-sports.
 */
function refineRacketCategory(productName: string): Category | undefined {
  if (/国羽|羽毛球(?!网球)/.test(productName)) {
    return categoryBySlug.get("badminton");
  }
  if (/乒乓球服|兵乓/.test(productName)) {
    return categoryBySlug.get("table-tennis");
  }
  return categoryBySlug.get("racket-sports");
}

/**
 * Listing page a product's category points to. The thin badminton and
 * table-tennis listings 301 to racket-sports, so links go there directly
 * instead of through a redirect. Product URLs keep the original category slug.
 */
export function categoryListing(slug: string): { name: string; href: string } {
  if (slug === "badminton" || slug === "table-tennis") {
    return { name: "Racket Sports", href: "/racket-sports" };
  }
  return { name: getCategory(slug)?.name ?? slug, href: `/${slug}` };
}

export const products: Product[] = rawProducts.map((item) => {
  const primaryZh =
    item.categories.find((zh) => categoryByZh.has(zh)) ?? item.categories[0];
  let category = categoryByZh.get(primaryZh);
  if (category?.slug === "racket-sports") {
    category = refineRacketCategory(item.name) ?? category;
  }
  const categorySlug = category?.slug ?? "sportswear";
  const categoryName = category?.name ?? "Sportswear";

  const taxonomy = taxonomyOf(item.id);

  return {
    ...item,
    slug: `${categorySlug}-${item.id}`,
    nameEn: taxonomy?.nameEn
      ? dedupeConsecutiveWords(taxonomy.nameEn)
      : englishName(
      item.name,
      categoryName,
      item.id,
      item.labelCode,
      item.labelZh,
    ),
    styleCode:
      styleCodeOverridesById[item.id] ??
      styleCodeOf(item.name, item.id, item.labelCode),
    categorySlug,
    categoryName,
    categoryZh: primaryZh ?? category?.zh ?? "运动休闲",
    sportSlug: taxonomy?.sportSlug ?? null,
    sportSlugs: taxonomy?.sportSlugs?.length
      ? taxonomy.sportSlugs
      : taxonomy?.sportSlug
        ? [taxonomy.sportSlug]
        : [],
    productType: taxonomy?.type ?? "Needs Product Type Review",
    typeSlug: taxonomy?.typeSlug ?? null,
    migrationStatus: taxonomy?.status ?? "Needs Review",
    seoTitle: taxonomy?.seoTitle
      ? dedupeConsecutiveWords(taxonomy.seoTitle)
      : null,
    seoDescription: taxonomy?.metaDescription
      ? dedupeConsecutiveWords(taxonomy.metaDescription)
      : null,
  };
});

const productBySlug = new Map(
  products.map((p): [string, Product] => [p.slug, p]),
);

const productsByCategory = new Map<string, Product[]>();
for (const product of products) {
  const list = productsByCategory.get(product.categorySlug) ?? [];
  list.push(product);
  productsByCategory.set(product.categorySlug, list);
}
for (const list of productsByCategory.values()) {
  list.sort((a, b) => Number(b.id) - Number(a.id));
}

export function getProductBySlug(slug: string): Product | undefined {
  return productBySlug.get(slug);
}

/**
 * Inquiry items saved before the CDN migration may carry legacy local paths
 * (e.g. "/images/products/basketball-22.png") from stale browser localStorage.
 * Resolve them to the current product image so views never show broken images.
 */
export function resolveProductImage(slug: string, image: string): string {
  if (image.startsWith("/")) {
    return productBySlug.get(slug)?.image ?? image;
  }
  return image;
}

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return productsByCategory.get(slug) ?? [];
}

export function getCategoryCount(slug: string): number {
  return getProductsByCategory(slug).length;
}

/** Prefer the full-resolution gallery shot over the CDN 300x300 thumbnail. */
function coverImageOf(product: Product | undefined): string {
  return product?.images?.[0] ?? product?.image ?? "";
}

export function getCategoryCover(slug: string): string {
  const first = getProductsByCategory(slug)[0];
  return coverImageOf(first) || getFeaturedProducts(1)[0]?.image || "";
}

export function getFeaturedProducts(limit = 12): Product[] {
  return [...products]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, limit);
}

/** Same sport (or same legacy category when no sport is confirmed). */
function siblingPool(product: Product): Product[] {
  if (!product.sportSlugs.length) {
    return getProductsByCategory(product.categorySlug);
  }
  return products.filter((p) =>
    product.sportSlug
      ? p.sportSlug === product.sportSlug
      : p.sportSlugs.some((s) => product.sportSlugs.includes(s)),
  );
}

/** Stable string hash, used to pick a different set of related styles per page. */
function hashKey(text: string): number {
  let hash = 5381;
  for (let i = 0; i < text.length; i += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

/**
 * Related styles from the same sport. Picks are seeded by the product so the
 * row differs from page to page, and one style name is used at most once so
 * the four cards show four different designs.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const pool = siblingPool(product).filter((p) => p.id !== product.id);
  const seen = new Set<string>();
  return pool
    .map((p): [Product, number] => [
      p,
      hashKey(`${product.slug}:${p.slug}`),
    ])
    .sort((a, b) => a[1] - b[1])
    .map(([p]) => p)
    .filter((p) => {
      const name = p.nameEn.split(" – Style ")[0];
      if (seen.has(name)) return false;
      seen.add(name);
      return true;
    })
    .slice(0, limit);
}

export type SiblingType = {
  slug: string;
  name: string;
  count: number;
  cover: string;
};

/**
 * Other product-type pages that also contain styles from this product's sport,
 * e.g. "Sports Shorts · 6 soccer styles" on a soccer jersey page.
 */
export function getSiblingTypes(product: Product, limit = 4): SiblingType[] {
  const types = new Map<string, Product[]>();
  for (const p of siblingPool(product)) {
    if (!p.typeSlug || p.typeSlug === product.typeSlug) continue;
    const list = types.get(p.typeSlug) ?? [];
    list.push(p);
    types.set(p.typeSlug, list);
  }
  return [...types.entries()]
    .map(([slug, items]): SiblingType => {
      const page = typePageBySlug.get(slug);
      return {
        slug,
        name: page?.name ?? slug,
        count: items.length,
        cover:
          items[hashKey(`${product.slug}:cover:${slug}`) % items.length]
            ?.image ?? "",
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getCategoriesWithCounts() {
  return categories.map((category) => ({
    ...category,
    count: getCategoryCount(category.slug),
    cover: getCategoryCover(category.slug),
  }));
}

/** Products per listing page; page N > 1 lives at `<listing>/page/N`. */
export const PER_PAGE = 24;

export function paginate<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages,
    total: items.length,
  };
}

/* ------------------------------------------------------------------ */
/* Consultant taxonomy listings (Confirmed products only)             */
/* ------------------------------------------------------------------ */

const byNewest = (a: Product, b: Product): number => Number(b.id) - Number(a.id);

/**
 * Confirmed products assigned to a taxonomy sport page (02_Taxonomy_Standards).
 * Single-sport styles come first; multi-sport styles are appended so existing
 * pages keep their original order.
 */
export function getProductsByTaxonomySport(slug: string): Product[] {
  const confirmed = products.filter((p) => p.migrationStatus === "Confirmed");
  return [
    ...confirmed.filter((p) => p.sportSlug === slug).sort(byNewest),
    ...confirmed
      .filter((p) => p.sportSlug === null && p.sportSlugs.includes(slug))
      .sort(byNewest),
  ];
}

/** Confirmed products assigned to a taxonomy product-type page. */
export function getProductsByTaxonomyType(slug: string): Product[] {
  return products
    .filter((p) => p.migrationStatus === "Confirmed" && p.typeSlug === slug)
    .sort(byNewest);
}

/** Confirmed products on a sport x product-type landing page. */
export function getProductsByCombo(sportSlug: string, typeSlug: string): Product[] {
  return getProductsByTaxonomySport(sportSlug).filter((p) => p.typeSlug === typeSlug);
}

/**
 * Confirmed products per product type inside one sport, e.g. for a
 * "Shop by garment" section on a sport page.
 */
export function getTypeCountsBySport(sportSlug: string): { typeSlug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of products) {
    if (p.migrationStatus !== "Confirmed" || !p.sportSlugs.includes(sportSlug) || !p.typeSlug) {
      continue;
    }
    counts.set(p.typeSlug, (counts.get(p.typeSlug) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([typeSlug, count]) => ({ typeSlug, count }))
    .sort((a, b) => b.count - a.count);
}

/** Confirmed products per sport inside one product type, for a "Shop by sport" section. */
export function getSportCountsByType(typeSlug: string): { sportSlug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of products) {
    if (p.migrationStatus !== "Confirmed" || p.typeSlug !== typeSlug) {
      continue;
    }
    for (const sportSlug of p.sportSlugs) {
      counts.set(sportSlug, (counts.get(sportSlug) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([sportSlug, count]) => ({ sportSlug, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Evenly spaced picks from the confirmed pool matching an optional sport and
 * type filter. Deterministic, so the same audience page always shows the
 * same styles.
 */
export function getStylePicks(
  filter: { sportSlug?: string; typeSlug?: string },
  limit = 4,
): Product[] {
  const base = filter.sportSlug
    ? getProductsByTaxonomySport(filter.sportSlug)
    : products.filter((p) => p.migrationStatus === "Confirmed").sort(byNewest);
  const pool = base.filter((p) => !filter.typeSlug || p.typeSlug === filter.typeSlug);
  if (pool.length <= limit) return pool;
  const step = pool.length / limit;
  return Array.from({ length: limit }, (_, i) => pool[Math.floor(i * step)]);
}

function coverFor(items: Product[], fallback: () => string): string {
  return coverImageOf(items[0]) || fallback();
}

/**
 * Hand-picked covers where the newest product's first shot crops badly in a
 * square card (e.g. tall garment+accessory compositions).
 */
const sportCoverOverrides: Record<string, string> = {
  soccer: "/images/products/gallery/ABUIABACGAAgrvHw0AYok4qFqgIwoAY4oAY.webp",
  "racket-sports": "/images/products/gallery/ABUIABACGAAg3OPRzwYokpf00gQwoAY4oAY.webp",
  running: "/images/products/gallery/ABUIABACGAAg6v7sogYonsrIxgYw6Ag4twg.webp",
};

/** Sport nav entries: taxonomy sport pages with Confirmed counts. */
export function getSportNav() {
  return sportPages.map((sport) => {
    const items = getProductsByTaxonomySport(sport.slug);
    return {
      ...sport,
      count: items.length,
      cover: sportCoverOverrides[sport.slug] ?? coverFor(items, () => getCategoryCover(sport.slug)),
    };
  });
}

/** Type nav entries: taxonomy type pages with Confirmed counts. */
export function getTypeNav() {
  return [...typePageBySlug.values()].map((type) => {
    const items = getProductsByTaxonomyType(type.slug);
    return {
      ...type,
      count: items.length,
      cover: coverFor(items, () => coverImageOf(getFeaturedProducts(1)[0])),
    };
  });
}

/** /sports index: taxonomy sport pages first, then legacy category pages. */
export function getSportsIndex() {
  // /badminton and /table-tennis 301 to /racket-sports; link there directly.
  const legacy = categories.filter(
    (c) =>
      !sportPages.some((s) => s.slug === c.slug) &&
      !racketRedirectSlugs.has(c.slug) &&
      getCategoryCount(c.slug) > 0,
  );
  return [
    ...getSportNav().map((s) => ({
      slug: s.slug,
      name: s.name,
      count: s.count,
      cover: s.cover,
    })),
    ...legacy.map((c) => ({
      slug: c.slug,
      name: c.name,
      count: getCategoryCount(c.slug),
      cover: getCategoryCover(c.slug),
    })),
  ];
}
