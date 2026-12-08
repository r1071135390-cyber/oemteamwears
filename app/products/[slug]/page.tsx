import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import AddToInquiry from "@/components/AddToInquiry";
import ProductGallery from "@/components/ProductGallery";
import {
  getProductBySlug,
  getRelatedProducts,
  getSiblingTypes,
  categoryListing,
  getCategory,
  products,
} from "@/lib/data";
import { typePageBySlug, sportPages } from "@/lib/taxonomy";
import { SITE } from "@/lib/site";
import { allFontVariableClassNames } from "@/lib/fonts";
import productIntros from "@/data/product-intros.json";
import imageSizes from "@/data/image-sizes.json";
import { getProductFaqs, getProductSpecs } from "@/lib/product-specs";
import { getProductGuide, splitGuideLinks } from "@/lib/product-guides";

// Every product is prerendered at build time (see generateStaticParams) and
// served as a static asset, so no Worker invocation is needed per request.
// Legacy product-type slugs that are not in generateStaticParams are rendered
// on demand and redirect to the new top-level type pages.

/** Short ordering summary — consistent with /how-to-order (approved figures only). */
const ORDER_STEPS = [
  {
    title: "Pick a style and send your inquiry",
    text: "Add this style to your inquiry with the sizes you need per player, or upload a roster. Submitting an inquiry is free and without obligation.",
    linkLabel: "Start an inquiry",
    href: "/inquiry",
  },
  {
    title: "Send the roster",
    text: "List each player's name, number and size. Youth and adult sizes can be mixed in one order.",
    linkLabel: "Roster ordering guide",
    href: "/customization/team-roster-ordering",
  },
  {
    title: "Get a quotation and mock-up",
    text: "You receive unit pricing and a digital mock-up showing your colors, crest, names and numbers within one working day. Nothing is produced before your written approval.",
    linkLabel: "Customization options",
    href: "/customization",
  },
  {
    title: "Production and delivery",
    text: "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation.",
    linkLabel: "How to order",
    href: "/how-to-order",
  },
];

/** Legacy /products/{slug} type pages → approved taxonomy URLs. */
const legacyTypeRedirects: Record<string, string> = {
  "teamwear-sets": "team-sets",
  "team-training-wear": "training-wear",
  "team-jackets": "team-jackets",
  "team-hoodies": "hoodies-sweatshirts",
  "team-shorts-and-pants": "sports-shorts",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...products.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (product) {
    const title = product.seoTitle
      ? { absolute: product.seoTitle }
      : `${product.nameEn} — ${product.categoryName}`;
    return {
      title,
      description:
        product.seoDescription ??
        `${product.nameEn}. Custom ${product.categoryName.toLowerCase()} teamwear with your colors, crest, names and numbers.`,
      alternates: { canonical: `/products/${product.slug}` },
      openGraph: {
        images: [product.images?.[0] ?? product.image].filter(Boolean),
      },
    };
  }

  const redirect = legacyTypeRedirects[slug];
  if (redirect) {
    return { title: typePageBySlug.get(redirect)?.title ?? "Teamwear" };
  }

  return { title: "Product not found" };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  // Legacy product-type slugs — 301 to the approved taxonomy URLs
  // (e.g. /products/teamwear-sets → /team-sets).
  if (!product) {
    const redirect = legacyTypeRedirects[slug];
    if (redirect) {
      permanentRedirect(`/${redirect}`);
    }
    notFound();
  }

  const category = getCategory(product.categorySlug);
  // Listing page for the category (legacy badminton / table-tennis → racket-sports).
  const listing = categoryListing(product.categorySlug);
  const related = getRelatedProducts(product, 4);
  const siblingTypes = getSiblingTypes(product, 4);
  const guide = getProductGuide(product);
  // Unique per-product intro; falls back to the category description.
  const intro = (productIntros as Record<string, string>)[product.slug];
  const specs = getProductSpecs(product);
  const faqs = getProductFaqs(product);
  const gallery = product.colorways?.length ? product.colorways : product.images ?? [];
  // Descriptive, non-duplicated alt text per gallery image.
  const galleryAlts = gallery.map((_, index) =>
    gallery.length > 1
      ? `${product.nameEn} – color option ${index + 1} of ${gallery.length}`
      : `${product.nameEn} – main product photo`,
  );
  const detailAlts = (product.details ?? []).map(
    (_, index) =>
      `${product.nameEn} – detail image ${index + 1} of ${product.details!.length}`,
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    sku: product.styleCode,
    productID: product.id,
    url: `${SITE.url}/products/${product.slug}`,
    // Absolute URLs are required for product images in structured data.
    image: (product.images?.length ? product.images : [product.image])
      .filter(Boolean)
      .map((src) => (src.startsWith("http") ? src : `${SITE.url}${src}`)),
    brand: { "@type": "Brand", name: SITE.name },
    manufacturer: {
      "@type": "Organization",
      name: SITE.operator,
      url: SITE.url,
    },
    category: product.categoryName,
    description:
      product.seoDescription ??
      `${product.nameEn}. Custom ${product.categoryName.toLowerCase()} teamwear with your colors, crest, names and numbers.`,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Minimum order quantity",
        value: "10 pieces per style",
      },
      {
        "@type": "PropertyValue",
        name: "Production lead time",
        value: "From 15 days, confirmed at quotation",
      },
      {
        "@type": "PropertyValue",
        name: "Customization options",
        value:
          "Team colors, club and school logos, player names, player numbers, sponsor graphics, custom artwork",
      },
      {
        "@type": "PropertyValue",
        name: "Sizing",
        value: "Per-player roster sizes, mixed youth and adult in one order",
      },
      {
        "@type": "PropertyValue",
        name: "Pre-production approval",
        value: "Digital mock-up approved before production",
      },
    ],
  };
  // Breadcrumb trail shared by the visible nav and BreadcrumbList JSON-LD:
  // Home / Sports / [Sport] / [Category when it has its own page] / Style.
  // Categories that redirect to the sport page (badminton, table-tennis) are
  // not repeated.
  const sport = sportPages.find((s) => s.slug === product.sportSlug);
  const crumbs: { name: string; href: string }[] = [
    { name: "Home", href: "/" },
    { name: "Sports", href: "/sports" },
    ...(sport ? [{ name: sport.name, href: `/${sport.slug}` }] : []),
    ...(sport?.slug === product.categorySlug || listing.href === `/${sport?.slug}`
      ? []
      : [{ name: listing.name, href: listing.href }]),
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE.url}${crumb.href === "/" ? "" : crumb.href}`,
      })),
      {
        "@type": "ListItem",
        position: crumbs.length + 1,
        name: `Style ${product.styleCode}`,
        item: `${SITE.url}/products/${product.slug}`,
      },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  // Same box rule as ProductGallery for products that have one photo only.
  const sizeOf: Record<string, number[]> = imageSizes;
  const [singleWidth = 1, singleHeight = 1] = sizeOf[product.image] ?? [1, 1];
  const singleRatio = Math.min(1.4, Math.max(0.75, singleWidth / singleHeight));
  // Only this product's entries go to the client: the full table has ~18k rows
  // and would be inlined into every product page (1.4 MB of HTML).
  const gallerySizes: Record<string, number[]> = Object.fromEntries(
    gallery
      .filter((src) => sizeOf[src])
      .map((src) => [src, sizeOf[src]]),
  );

  // The next/font variable classes mount the --font-* CSS variables
  // used by the player names & numbers preview.
  return (
    <div className={allFontVariableClassNames}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd, faqJsonLd]),
        }}
      />
      <section className="container-page pt-8">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link href="/" className="transition hover:text-ink">
            Home
          </Link>
          {crumbs.slice(1).map((crumb) => (
            <span key={crumb.href} className="contents">
              <span>/</span>
              <Link href={crumb.href} className="transition hover:text-ink">
                {crumb.name}
              </Link>
            </span>
          ))}
          <span>/</span>
          <span className="text-ink/70">Style {product.styleCode}</span>
        </nav>
      </section>

      <section className="container-page grid grid-cols-1 gap-10 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {product.images?.length ? (
          <ProductGallery
            colorways={gallery}
            alts={galleryAlts}
            sizes={gallerySizes}
          />
        ) : (
          <div
            className="relative mx-auto overflow-hidden rounded-3xl border border-clay bg-white"
            style={{
              width: `min(100%, ${Math.round(620 * singleRatio)}px)`,
              aspectRatio: singleRatio,
            }}
          >
            <img
              src={product.image}
              alt={`${product.nameEn} – main product photo`}
              className="h-full w-full object-contain p-6"
            />
            <span className="absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-volt">
              Customizable
            </span>
          </div>
        )}

        <div className="flex min-w-0 flex-col">
          <Link
            href={listing.href}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted transition hover:text-ink"
          >
            {listing.name}
          </Link>
          <h1 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
            {product.nameEn}
          </h1>

          <p className="mt-6 text-sm leading-7 text-ink/70">
            {intro ??
              category?.description ??
              "Performance teamwear built for training and match day."}
          </p>

          {product.details?.length ? (
            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Product details
              </p>
              <div className="mt-3 space-y-4">
                {product.details.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={detailAlts[index]}
                    loading="lazy"
                    className="w-full rounded-2xl border border-clay bg-white object-contain"
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8 rounded-2xl border border-clay bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Made to order
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-ink/75">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                Your team colors, crest and sponsor logos
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                Player names and numbers included
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                Youth to adult sizing, mixed-size team orders
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                Minimum order quantity and production time are confirmed during
                inquiry
              </li>
            </ul>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-clay bg-white px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Style No.
              </p>
              <p className="mt-1 text-sm font-semibold">{product.styleCode}</p>
            </div>
            <div className="rounded-xl border border-clay bg-white px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Category
              </p>
              <p className="mt-1 text-sm font-semibold">
                {product.categoryName}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <AddToInquiry
              slug={product.slug}
              id={product.id}
              styleCode={product.styleCode}
              nameEn={product.nameEn}
              image={product.image}
              categorySlug={product.categorySlug}
              categoryName={product.categoryName}
              colorways={product.colorways}
            />
          </div>

          <div className="mt-4">
            <Link
              href={listing.href}
              className="inline-flex w-full items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition hover:border-ink"
            >
              More {listing.name}
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0">
            <p className="eyebrow">About this kind of product</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              {guide.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {guide.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="text-sm leading-7 text-ink/75"
                >
                  {splitGuideLinks(paragraph).map((part, index) =>
                    typeof part === "string" ? (
                      part
                    ) : (
                      <Link
                        key={`${part.href}-${index}`}
                        href={part.href}
                        className="underline decoration-ink/25 underline-offset-4 transition hover:text-ink hover:decoration-ink"
                      >
                        {part.label}
                      </Link>
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <p className="eyebrow">How to order</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Order {product.styleCode} in four steps
            </h2>
            <ol className="mt-6 space-y-3">
              {ORDER_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-clay bg-white p-5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-volt">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-sm font-bold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {step.text}{" "}
                    <Link
                      href={step.href}
                      className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                    >
                      {step.linkLabel}
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-bone py-12">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  More {sport?.name ?? product.categoryName} styles
                </h2>
              </div>
              <Link
                href={sport?.slug ? `/${sport.slug}` : listing.href}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>

            {siblingTypes.length > 0 ? (
              <>
                <p className="eyebrow mt-12">Other categories in {sport?.name ?? product.categoryName}</p>
                <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {siblingTypes.map((type) => (
                    <Link
                      key={type.slug}
                      href={`/${type.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-clay bg-white transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(12,15,13,0.45)]"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-white">
                        {type.cover ? (
                          <img
                            src={type.cover}
                            alt={`${type.name} for ${sport?.name ?? product.categoryName}`}
                            loading="lazy"
                            className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
                          />
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col gap-1 border-t border-clay/70 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {type.count}{" "}
                          {(sport?.name ?? product.categoryName).toLowerCase()}{" "}
                          {type.count === 1 ? "style" : "styles"}
                        </p>
                        <h3 className="text-sm font-semibold leading-5 text-ink">
                          {type.name}
                        </h3>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <span className="text-xs text-muted">
                            Browse all sports
                          </span>
                          <span className="text-base leading-none text-ink transition group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="container-page py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="min-w-0">
            <p className="eyebrow">Specifications</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Style {product.styleCode} details
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              Attributes below are taken from the style title. Fabric
              composition and the size chart are confirmed with your quotation.
            </p>
            <dl className="mt-6 divide-y divide-clay border-y border-clay">
              {specs.map((row) => (
                <div
                  key={`${row.label}-${row.value}`}
                  className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-4 py-3 text-sm"
                >
                  <dt className="font-semibold text-ink/80">{row.label}</dt>
                  <dd className="min-w-0 leading-6 text-ink/75">
                    {row.href ? (
                      <Link
                        href={row.href}
                        className="underline decoration-ink/20 underline-offset-4 transition hover:text-ink hover:decoration-ink"
                      >
                        {row.value}
                      </Link>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Link
                href="/faq"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
              >
                All ordering FAQs
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <p className="eyebrow">Product FAQ</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Questions about Style {product.styleCode}
            </h2>
            <div className="mt-6 space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-base font-bold leading-snug">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/75">{faq.a}</p>
                  {faq.link ? (
                    <Link
                      href={faq.link.href}
                      className="mt-2 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 transition hover:text-ink hover:underline"
                    >
                      {faq.link.label}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
