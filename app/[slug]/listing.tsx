import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getProductsByCategory,
  getProductsByTaxonomySport,
  getProductsByTaxonomyType,
  getCategory,
  getSportCountsByType,
  getTypeCountsBySport,
  paginate,
  PER_PAGE,
} from "@/lib/data";
import { categories, categoryBySlug } from "@/lib/site";
import {
  sportPages,
  sportSeo,
  typePageBySlug,
  legacyCategorySlugs,
  racketRedirectSlugs,
} from "@/lib/taxonomy";
import { sportContentBySlug } from "@/data/sport-content";
import {
  BreadcrumbJsonLd,
  GridSection,
  HeroCta,
  LinkCardSection,
  OrderingSection,
  SportFaqSection,
  resolvePage,
  pageHref,
  sharedFaqs,
} from "@/components/listing";
import { getCombo } from "@/data/combo-content";
import {
  typePageContentBySlug,
  typePageExtraSections,
} from "@/data/type-content";
import type { Product } from "@/lib/types";

function sportNameOf(slug: string) {
  return sportPages.find((sport) => sport.slug === slug)?.name ?? slug;
}

/** Garment types that are largely general styles; these pages also link to /sportswear. */
const GENERAL_TYPES = new Set([
  "hoodies-sweatshirts",
  "sports-t-shirts",
  "team-jackets",
  "sports-pants",
  "team-polos",
]);

/**
 * "Shop by sport" links for a type page: a sport-specific landing page when
 * one exists, otherwise the sport's main listing.
 */
function bySportLinks(typeSlug: string) {
  const links = getSportCountsByType(typeSlug).map((entry) => {
    const combo = getCombo(entry.sportSlug, typeSlug);
    return combo
      ? { href: `/${entry.sportSlug}/${typeSlug}`, label: combo.name, note: `${entry.count} styles` }
      : {
          href: `/${entry.sportSlug}`,
          label: sportNameOf(entry.sportSlug),
          note: `${entry.count} styles`,
        };
  });
  if (GENERAL_TYPES.has(typeSlug)) {
    links.push({ href: "/sportswear", label: "Casual sportswear", note: "Off-court jackets, hoodies & tees" });
  }
  return links;
}

/**
 * "Shop by garment" links for a sport page: a sport x type landing page when
 * one exists, otherwise the product-type page.
 */
function byGarmentLinks(sportSlug: string, sportName: string) {
  return getTypeCountsBySport(sportSlug).map((entry) => {
    const combo = getCombo(sportSlug, entry.typeSlug);
    return combo
      ? { href: `/${sportSlug}/${entry.typeSlug}`, label: combo.name, note: `${entry.count} styles` }
      : {
          href: `/${entry.typeSlug}`,
          label: `${sportName} ${typePageBySlug.get(entry.typeSlug)?.name ?? entry.typeSlug}`,
          note: `${entry.count} styles`,
        };
  });
}

type Listing = "type" | "sport" | "category";

function listingKind(slug: string): Listing | null {
  if (typePageBySlug.has(slug)) return "type";
  if (sportPages.some((sport) => sport.slug === slug)) return "sport";
  if (categoryBySlug.has(slug)) return "category";
  return null;
}

/** Thin legacy category pages consolidated into /racket-sports (301). */
function racketRedirectTarget(slug: string): string | null {
  return racketRedirectSlugs.has(slug) ? "/racket-sports" : null;
}

function listingProducts(slug: string, kind: Listing): Product[] {
  if (kind === "type") return getProductsByTaxonomyType(slug);
  if (kind === "sport") return getProductsByTaxonomySport(slug);
  return getProductsByCategory(slug);
}

/** Content for the legacy category pages that stay published (sportswear, family). */
const legacyContent: Record<
  string,
  { title: string; h1: string; intro: string[]; links: { href: string; label: string }[] }
> = {
  sportswear: {
    title: "Custom Team Jackets, Hoodies & Casual Sportswear",
    h1: "Custom Team Jackets, Hoodies & Casual Sportswear",
    intro: [
      "Off-court teamwear — zip jackets, hoodies, sweatshirts, warm-up tops and casual pieces that keep your club visible away from the game, produced in your colors with your crest.",
      "Order in size quantities for merch runs or per roster for squad editions, and combine everything with your match kit in one shipment.",
    ],
    links: [
      { href: "/team-jackets", label: "Custom team jackets" },
      { href: "/hoodies-sweatshirts", label: "Custom team hoodies" },
      { href: "/sports-t-shirts", label: "Custom sports t-shirts" },
      { href: "/resources/team-uniform-reorder-new-season", label: "Reorder guide" },
      { href: "/how-to-order", label: "How ordering works" },
    ],
  },
  family: {
    title: "Family & Kids Teamwear",
    h1: "Family & Kids Teamwear",
    intro: [
      "Matching kids and family sets for school events, weekend sport and club family days.",
    ],
    links: [
      { href: "/teamwear-for/schools", label: "Teamwear for schools" },
      { href: "/sports-t-shirts", label: "Custom sports t-shirts" },
      { href: "/how-to-order", label: "How ordering works" },
    ],
  },
};

/** Every listing (product type, sport and legacy category) that has its own page. */
function listingSlugs() {
  return [
    ...new Set([
      ...categories.map((category) => category.slug),
      ...typePageBySlug.keys(),
    ]),
  ].filter((slug) => !racketRedirectTarget(slug));
}

export function generateStaticParams() {
  return listingSlugs().map((slug) => ({ slug }));
}

/** Pages 2..N of every listing, prerendered at /<listing>/page/<n>. */
export function paginatedStaticParams() {
  return listingSlugs().flatMap((slug) => {
    const totalPages = paginate(
      listingProducts(slug, listingKind(slug)!),
      1,
      PER_PAGE,
    ).totalPages;
    return Array.from({ length: totalPages - 1 }, (_, index) => ({
      slug,
      page: String(index + 2),
    }));
  });
}

export function listingMetadata(slug: string, pageParam?: string): Metadata {
  // /badminton and /table-tennis 301 to /racket-sports; skip their metadata.
  if (racketRedirectTarget(slug)) {
    return { title: "Racket Sports", alternates: { canonical: "/racket-sports" } };
  }

  // Paginated pages self-canonical and carry the page number in the title.
  let canonical = `/${slug}`;
  let pageSuffix = "";
  let pageNote = "";
  const kind = listingKind(slug);
  if (kind) {
    const totalPages = paginate(
      listingProducts(slug, kind),
      1,
      PER_PAGE,
    ).totalPages;
    const { page, redirectTo } = resolvePage(`/${slug}`, pageParam, totalPages);
    if (!redirectTo && page > 1) {
      canonical = pageHref(`/${slug}`, page);
      pageSuffix = ` – Page ${page}`;
      // Pages 2..N get their own description so they do not duplicate page 1.
      pageNote = ` Page ${page} of ${totalPages}.`;
    }
  }

  const typePage = typePageBySlug.get(slug);
  if (typePage) {
    const empty = getProductsByTaxonomyType(slug).length === 0;
    return {
      title: `${typePage.title}${pageSuffix}`,
      description: `${typePage.description}${pageNote}`,
      alternates: { canonical },
      ...(empty ? { robots: { index: false, follow: true } } : {}),
    };
  }

  // Legacy category pages with no products stay out of the index.
  if (legacyCategorySlugs.has(slug) && getCategory(slug)) {
    const empty = getProductsByCategory(slug).length === 0;
    return {
      title: `${legacyContent[slug]?.title ?? getCategory(slug)!.name}${pageSuffix}`,
      description: `${getCategory(slug)!.description}${pageNote}`,
      alternates: { canonical },
      ...(empty ? { robots: { index: false, follow: true } } : {}),
    };
  }

  if (sportPages.some((sport) => sport.slug === slug) && sportSeo[slug]) {
    return {
      title: `${sportSeo[slug].title}${pageSuffix}`,
      description: `${sportSeo[slug].description}${pageNote}`,
      alternates: { canonical },
    };
  }

  const category = getCategory(slug);
  if (!category) return { title: "Sport not found" };

  return {
    title: `${category.name} teamwear${pageSuffix}`,
    description: `${category.description}${pageNote}`,
    alternates: { canonical },
  };
}

/**
 * Body of app/[slug] (page 1) and app/[slug]/page/[page] (later pages).
 * Both routes are fully prerendered, so neither reads the query string.
 */
export async function renderListing(slug: string, pageParam?: string) {
  // /badminton/page/<n> 301 like /badminton itself (next.config redirects).
  const redirectTarget = racketRedirectTarget(slug);
  if (redirectTarget) permanentRedirect(redirectTarget);

  const kind = listingKind(slug);
  // Unknown slugs have no listing at any page number.
  if (!kind) notFound();

  const allProducts = listingProducts(slug, kind);
  const totalPages = paginate(allProducts, 1, PER_PAGE).totalPages;

  // Paginated URLs self-canonical; non-canonical page numbers (/page/1,
  // /page/999, /page/abc) redirect to the page they duplicate.
  const { page: pageNumber, redirectTo } = resolvePage(
    `/${slug}`,
    pageParam,
    totalPages,
  );
  if (redirectTo) permanentRedirect(redirectTo);

  // 1) Product-type page (/team-sets, /team-jerseys, ...)
  const typePage = typePageBySlug.get(slug);
  if (typePage) {
    const result = paginate(getProductsByTaxonomyType(slug), pageNumber, PER_PAGE);
    const content = typePageContentBySlug.get(slug);
    const h1 = content?.h1 ?? typePage.name;
    const faqs = [...sharedFaqs(typePage.name.toLowerCase()), ...(content?.faqs ?? [])];
    return (
      <>
        <BreadcrumbJsonLd
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Teamwear", href: "/products" },
            { name: typePage.name, href: `/${slug}` },
          ]}
        />
        <section className="bg-ink py-12 text-white">
          <div className="container-page">
            <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
              <Link href="/" className="transition hover:text-volt">
                Home
              </Link>
              <span>/</span>
              <Link href="/products" className="transition hover:text-volt">
                Teamwear
              </Link>
              <span>/</span>
              <span className="text-white/70">{typePage.name}</span>
            </nav>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
                  {h1}
                </h1>
                {content?.intro.length ? (
                  <div className="mt-4 space-y-3">
                    {content.intro.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="max-w-3xl text-sm leading-6 text-white/60"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                    {typePage.description}
                  </p>
                )}
                {result.total > 0 ? <HeroCta /> : null}
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">
                {result.total} {result.total === 1 ? "style" : "styles"}
              </p>
            </div>
          </div>
        </section>
        <GridSection
          items={result.items}
          basePath={`/${slug}`}
          page={result.page}
          totalPages={result.totalPages}
        />
        {content?.sections.length ? (
          <section className="bg-bone py-12">
            <div className="container-page max-w-3xl space-y-10">
              {[...content.sections, ...(typePageExtraSections[slug] ?? [])].map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl font-black uppercase tracking-tight sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-sm leading-7 text-ink/70"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <LinkCardSection
          eyebrow={`${typePage.name} by sport`}
          heading={`Shop ${typePage.name.toLowerCase()} by sport`}
          intro={
            slug === "accessories"
              ? "Some accessories are built for one sport, such as marathon socks for running. Pick a sport to see its full range, including the accessories assigned to it."
              : "Most styles are built around one sport. Pick a sport to see only its jerseys, sets or training wear, with guidance written for that game."
          }
          items={bySportLinks(slug)}
          more={{ href: "/sports", label: "All sports" }}
        />
        {result.total > 0 ? (
          <>
            <OrderingSection />
            <SportFaqSection faqs={faqs} />
          </>
        ) : null}
        {content?.links.length ? (
          <section className="container-page py-12">
            <p className="eyebrow">Related</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {content.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-clay bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </>
    );
  }

  // 2) Taxonomy sport page — Confirmed products only
  if (sportPages.some((sport) => sport.slug === slug)) {
    const result = paginate(getProductsByTaxonomySport(slug), pageNumber, PER_PAGE);
    const category = getCategory(slug);
    const sportName = category?.name ?? slug;
    const content = sportContentBySlug.get(slug);
    const h1 = content?.h1 ?? sportName;
    const intro = content?.intro ?? [];
    const faqs = [...sharedFaqs(sportName), ...(content?.faqs ?? [])];

    return (
      <>
        <BreadcrumbJsonLd
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Sports", href: "/sports" },
            { name: sportName, href: `/${slug}` },
          ]}
        />
        <section className="bg-ink py-12 text-white">
          <div className="container-page">
            <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
              <Link href="/" className="transition hover:text-volt">
                Home
              </Link>
              <span>/</span>
              <Link href="/sports" className="transition hover:text-volt">
                Sports
              </Link>
              <span>/</span>
              <span className="text-white/70">{sportName}</span>
            </nav>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
                  {h1}
                </h1>
                {intro.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {intro.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="max-w-3xl text-sm leading-6 text-white/60"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                    {category?.description ?? ""}
                  </p>
                )}
                <HeroCta />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">
                {result.total} {result.total === 1 ? "style" : "styles"}
              </p>
            </div>
          </div>
        </section>
        <GridSection
          items={result.items}
          basePath={`/${slug}`}
          page={result.page}
          totalPages={result.totalPages}
        />
        {content?.sections.length ? (
          <section className="bg-bone py-12">
            <div className="container-page max-w-3xl space-y-10">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl font-black uppercase tracking-tight sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-sm leading-7 text-ink/70"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <LinkCardSection
          eyebrow={`${sportName} by garment`}
          heading={`Shop ${sportName} by garment`}
          intro={`Narrow the ${sportName.toLowerCase()} range to one garment type — each page lists only the ${sportName.toLowerCase()} styles of that kind, with sizing and ordering guidance for that piece.`}
          items={byGarmentLinks(slug, sportName)}
          more={{ href: "/products", label: "All garment types" }}
        />
        <OrderingSection />
        <SportFaqSection faqs={faqs} />
        {content?.links.length ? (
          <section className="container-page pb-16">
            <p className="eyebrow">Related guides &amp; teamwear</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {content.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-clay bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </>
    );
  }

  // 3) Legacy category page — original behaviour (URL preserved)
  if (!categoryBySlug.has(slug)) notFound();
  const category = getCategory(slug);
  if (!category) notFound();
  const result = paginate(getProductsByCategory(slug), pageNumber, PER_PAGE);
  const content = legacyContent[slug];
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Sports", href: "/sports" },
          { name: category.name, href: `/${slug}` },
        ]}
      />
      <HeroSection
        breadcrumbLabel="Sports"
        breadcrumbHref="/sports"
        title={category.name}
        headline={content?.h1 ?? category.name}
        paragraphs={content?.intro ?? [category.description]}
        total={result.total}
      />
      <GridSection
        items={result.items}
        basePath={`/${slug}`}
        page={result.page}
        totalPages={result.totalPages}
      />
      <OrderingSection />
      <SportFaqSection faqs={sharedFaqs(category.name.toLowerCase())} />
      {content?.links.length ? (
        <section className="container-page pb-16">
          <p className="eyebrow">Related teamwear</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {content.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-clay bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

function HeroSection({
  breadcrumbLabel,
  breadcrumbHref,
  title,
  headline,
  paragraphs,
  total,
}: {
  breadcrumbLabel: string;
  breadcrumbHref: string;
  title: string;
  headline: string;
  paragraphs: string[];
  total: number;
}) {
  return (
    <section className="bg-ink py-12 text-white">
      <div className="container-page">
        <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
          <Link href="/" className="transition hover:text-volt">
            Home
          </Link>
          <span>/</span>
          <Link href={breadcrumbHref} className="transition hover:text-volt">
            {breadcrumbLabel}
          </Link>
          <span>/</span>
          <span className="text-white/70">{title}</span>
        </nav>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {headline}
            </h1>
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                {paragraph}
              </p>
            ))}
            {total > 0 ? <HeroCta /> : null}
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">
            {total} {total === 1 ? "style" : "styles"}
          </p>
        </div>
      </div>
    </section>
  );
}
