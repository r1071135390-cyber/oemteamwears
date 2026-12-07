import { audiences } from "@/lib/audiences";
import { customizationOptions } from "@/lib/customization";
import { articles } from "@/data/articles";
import { comboContent } from "@/data/combo-content";
import catalogLastmod from "@/data/catalog-lastmod.json";
import productLastmod from "@/data/product-lastmod.json";
import {
  getProductsByCombo,
  getSportNav,
  getTypeNav,
  getCategoryCount,
  products,
} from "@/lib/data";
import { legacyCategorySlugs } from "@/lib/taxonomy";
import { SITE } from "@/lib/site";
import { paginatedStaticParams as listingPages } from "@/app/[slug]/listing";
import { paginatedStaticParams as comboPages } from "@/app/[slug]/[type]/listing";

export const dynamic = "force-static";

// Baked at build time by scripts/write-lastmod.mjs (prebuild:cf).
const fallbackModified: string = catalogLastmod.lastModified;
const perProductLastmod = productLastmod as Record<string, string>;

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function urlEntry(
  url: string,
  changeFrequency: string,
  priority: number,
  lastModified?: string,
  image?: { loc: string; title: string },
): string {
  const parts = [`<loc>${escapeXml(url)}</loc>`];
  if (lastModified) parts.push(`<lastmod>${lastModified}</lastmod>`);
  parts.push(`<changefreq>${changeFrequency}</changefreq>`);
  parts.push(`<priority>${priority.toFixed(1)}</priority>`);
  if (image) {
    parts.push(
      `<image:image><image:loc>${escapeXml(image.loc)}</image:loc>` +
        `<image:title>${escapeXml(image.title)}</image:title></image:image>`,
    );
  }
  return `<url>${parts.join("")}</url>`;
}

function latestOf(ids: string[]): string {
  let latest = fallbackModified;
  for (const id of ids) {
    const d = perProductLastmod[id];
    if (d && d > latest) latest = d;
  }
  return latest;
}

/**
 * Pages 2..N of a listing, exactly the ones prerendered at `<path>/page/<n>`
 * (see the `paginatedStaticParams` functions behind `pagesOf`). They share the
 * last-modified date of their first page and sit one priority step below it.
 */
function pagesOf(paths: { slug: string; type?: string; page: string }[]) {
  const byPath = new Map<string, string[]>();
  for (const { slug, type, page } of paths) {
    const path = type ? `/${slug}/${type}` : `/${slug}`;
    byPath.set(path, [...(byPath.get(path) ?? []), page]);
  }
  return (path: string) => byPath.get(path) ?? [];
}

const listingPageNumbers = pagesOf(listingPages());
const comboPageNumbers = pagesOf(comboPages());

function pageEntries(
  base: string,
  path: string,
  pages: string[],
  lastModified: string | undefined,
  priority: number,
): string[] {
  return pages.map((page) =>
    urlEntry(`${base}${path}/page/${page}`, "weekly", priority, lastModified),
  );
}

export function GET(): Response {
  const base = SITE.url;

  const entries: string[] = [
    urlEntry(`${base}/`, "weekly", 1),
    urlEntry(`${base}/sports`, "weekly", 0.9),
    urlEntry(`${base}/products`, "weekly", 0.9),
    urlEntry(`${base}/resources`, "weekly", 0.8),
    urlEntry(`${base}/faq`, "monthly", 0.7),
    urlEntry(`${base}/how-to-order`, "monthly", 0.7),
    urlEntry(`${base}/customization`, "monthly", 0.7),
    ...customizationOptions.map((option) =>
      urlEntry(`${base}/customization/${option.slug}`, "monthly", 0.6),
    ),
    urlEntry(`${base}/teamwear-for`, "monthly", 0.7),
    urlEntry(`${base}/about`, "monthly", 0.6),
    urlEntry(`${base}/contact`, "monthly", 0.6),
    urlEntry(`${base}/inquiry`, "monthly", 0.5),
  ];

  for (const a of audiences) {
    entries.push(
      urlEntry(`${base}/teamwear-for/${a.slug}`, "monthly", 0.6),
    );
  }

  for (const sport of getSportNav()) {
    if (sport.count > 0) {
      const sportIds = products
        .filter((p) => p.migrationStatus === "Confirmed" && p.sportSlug === sport.slug)
        .map((p) => p.id);
      const lastModified = latestOf(sportIds);
      entries.push(urlEntry(`${base}/${sport.slug}`, "weekly", 0.8, lastModified));
      entries.push(
        ...pageEntries(base, `/${sport.slug}`, listingPageNumbers(`/${sport.slug}`), lastModified, 0.7),
      );
    }
  }

  for (const type of getTypeNav()) {
    if (type.count > 0) {
      entries.push(urlEntry(`${base}/${type.slug}`, "weekly", 0.8));
      entries.push(
        ...pageEntries(base, `/${type.slug}`, listingPageNumbers(`/${type.slug}`), undefined, 0.7),
      );
    }
  }

  // Sport x product-type landing pages — only while they have products.
  for (const combo of comboContent) {
    const ids = getProductsByCombo(combo.sportSlug, combo.typeSlug).map((p) => p.id);
    if (ids.length > 0) {
      const path = `/${combo.sportSlug}/${combo.typeSlug}`;
      const lastModified = latestOf(ids);
      entries.push(urlEntry(`${base}${path}`, "weekly", 0.8, lastModified));
      entries.push(...pageEntries(base, path, comboPageNumbers(path), lastModified, 0.7));
    }
  }

  // Legacy category pages that stay published (sportswear, family) — only when stocked.
  for (const slug of legacyCategorySlugs) {
    if (getCategoryCount(slug) > 0) {
      entries.push(urlEntry(`${base}/${slug}`, "weekly", 0.6, fallbackModified));
      entries.push(
        ...pageEntries(base, `/${slug}`, listingPageNumbers(`/${slug}`), fallbackModified, 0.5),
      );
    }
  }

  for (const article of articles) {
    entries.push(
      urlEntry(
        `${base}/resources/${article.slug}`,
        "monthly",
        0.6,
        article.datePublished,
        article.hero
          ? {
              loc: `${base}${article.hero.src}`,
              title: article.title,
            }
          : undefined,
      ),
    );
  }

  for (const p of products) {
    entries.push(
      urlEntry(
        `${base}/products/${p.slug}`,
        "monthly",
        0.5,
        perProductLastmod[p.id] ?? fallbackModified,
        {
          loc: `${base}${p.image}`,
          title: p.nameEn,
        },
      ),
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ` +
    `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">` +
    entries.join("") +
    `</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
