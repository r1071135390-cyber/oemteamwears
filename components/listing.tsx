import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { paginate } from "@/lib/data";
import { SITE } from "@/lib/site";
import { sportOrderingSteps } from "@/data/sport-content";
import type { Product } from "@/lib/types";

/**
 * Building blocks shared by every product listing page (sport, product-type,
 * sport x type and legacy category listings): pagination helpers, the product
 * grid, the ordering steps, FAQ blocks and BreadcrumbList JSON-LD.
 */

/** Canonical path of listing page `n`: page 1 is the listing itself. */
export function pageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}/page/${page}`;
}

/**
 * Resolve the `page` segment of a listing URL (`/<listing>/page/N`; page 1 has
 * none). Returns the page number when the URL is the canonical form for that
 * page, else the URL to redirect to ("1" → base path, out of range → last
 * page, garbage → base path).
 */
export function resolvePage(
  basePath: string,
  pageParam: string | undefined,
  totalPages: number,
): { page: number; redirectTo: string | null } {
  if (pageParam === undefined) return { page: 1, redirectTo: null };
  if (!/^\d+$/.test(pageParam) || Number(pageParam) < 1) {
    return { page: 1, redirectTo: basePath };
  }
  const page = Number(pageParam);
  if (page === 1) return { page: 1, redirectTo: basePath };
  if (page > totalPages) {
    return { page: totalPages, redirectTo: pageHref(basePath, totalPages) };
  }
  return { page, redirectTo: null };
}

/** Numbered pagination. Up to 30 pages every number is shown so no product
 *  sits more than two clicks from its listing page; beyond that a window. */
export function pageWindow(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 30) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const items: (number | "gap")[] = [];
  let previous = 0;
  for (let n = 1; n <= totalPages; n += 1) {
    if (n === 1 || n === totalPages || Math.abs(n - page) <= 2) {
      if (n - previous > 1) items.push("gap");
      items.push(n);
      previous = n;
    }
  }
  return items;
}

/**
 * Shared FAQ copy for taxonomy sport pages — merged with per-sport FAQs from
 * sport-content. Must stay in sync with the FAQPage JSON-LD rendered next to
 * it (no invented numbers/claims).
 */
export function sharedFaqs(name: string) {
  return [
    {
      q: `Can we customize ${name} in our team colors?`,
      a: "Yes. Every style can be produced in your team colors with your logo, player names and numbers — pick a catalogue style or send us your own design.",
    },
    {
      q: "What is the minimum order?",
      a: "Orders start from 10 pieces per style. Every piece is produced to the size on your roster, so youth and adult sizes can be mixed within one order.",
    },
    {
      q: "How do we get a quote and how long does production take?",
      a: "Send us the style, sizes and quantities through the inquiry page. You receive unit pricing and a digital mock-up within one working day, and production runs from 15 days — the schedule is confirmed in your quotation.",
    },
  ];
}

export function BreadcrumbJsonLd({ crumbs }: { crumbs: { name: string; href: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE.url}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }),
      }}
    />
  );
}

/** "How ordering works" steps shared by sport, type and legacy listing pages. */
export function OrderingSection() {
  return (
    <section className="container-page py-12">
      <p className="eyebrow">How ordering works</p>
      <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
        From style pick to team delivery
      </h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sportOrderingSteps.map((step, index) => (
          <li
            key={step.step}
            className="flex flex-col rounded-2xl border border-clay bg-white p-5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-volt">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-sm font-bold uppercase tracking-wide">
              {step.step}
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink/65">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Hero call-to-action row used on every listing page. */
export function HeroCta() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link href="/inquiry" className="btn-primary">
        Request a team quote
      </Link>
      <Link href="/how-to-order" className="btn-ghost">
        How ordering works
      </Link>
    </div>
  );
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      }}
    />
  );
}

export function SportFaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <section className="container-page py-12">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Common questions
        </h2>
        <div className="mt-6 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-clay bg-white px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-bold uppercase tracking-wide">
                {item.q}
                <span
                  aria-hidden
                  className="text-base text-muted transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-ink/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export function GridSection({
  items,
  basePath,
  page,
  totalPages,
}: {
  items: Product[];
  basePath: string;
  page: number;
  totalPages: number;
}) {
  return (
    <section className="container-page py-12">
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-clay bg-white/60 p-12 text-center">
          <h2 className="text-lg font-semibold">Coming soon</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            This collection is being updated. Contact us and we will send the
            latest styles for this category.
          </p>
          <Link href="/contact" className="btn-dark mt-6">
            Ask for the catalogue
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 ? (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-clay pt-6">
              {page > 1 ? (
                <Link
                  href={pageHref(basePath, page - 1)}
                  className="btn-dark px-5 py-2.5 text-xs"
                >
                  ← Previous
                </Link>
              ) : (
                <span className="text-xs uppercase tracking-[0.16em] text-muted">
                  ← Previous
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Page {page} of {totalPages}
              </span>
              <nav
                aria-label="Pagination"
                className="order-last flex w-full flex-wrap items-center justify-center gap-2 sm:order-none sm:w-auto"
              >
                {pageWindow(page, totalPages).map((item, index) =>
                  item === "gap" ? (
                    <span
                      key={`gap-${index}`}
                      aria-hidden
                      className="px-1 text-xs text-muted"
                    >
                      …
                    </span>
                  ) : (
                    <Link
                      key={item}
                      href={pageHref(basePath, item)}
                      aria-current={item === page ? "page" : undefined}
                      className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-2 text-xs font-semibold transition ${
                        item === page
                          ? "border-ink bg-ink text-volt"
                          : "border-clay bg-white text-ink hover:border-ink"
                      }`}
                    >
                      {item}
                    </Link>
                  ),
                )}
              </nav>
              {page < totalPages ? (
                <Link
                  href={pageHref(basePath, page + 1)}
                  className="btn-dark px-5 py-2.5 text-xs"
                >
                  Next →
                </Link>
              ) : (
                <span className="text-xs uppercase tracking-[0.16em] text-muted">
                  Next →
                </span>
              )}
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}

/**
 * Grid of internal link cards used for cross-links between listing pages
 * (e.g. "Shop by sport" on a type page, "Shop by garment" on a sport page).
 */
export function LinkCardSection({
  eyebrow,
  heading,
  intro,
  items,
  more,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  items: { href: string; label: string; note?: string }[];
  more?: { href: string; label: string };
}) {
  if (items.length === 0) return null;
  return (
    <section className="bg-bone py-12">
      <div className="container-page">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          {heading}
        </h2>
        {intro ? (
          <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/70">{intro}</p>
        ) : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-clay bg-white px-4 py-5 transition hover:border-ink"
            >
              <span className="block text-sm font-bold uppercase tracking-wide text-ink">
                {item.label}
              </span>
              {item.note ? (
                <span className="mt-1 block text-xs text-muted">{item.note}</span>
              ) : null}
            </Link>
          ))}
        </div>
        {more ? (
          <Link
            href={more.href}
            className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 transition hover:text-ink hover:underline"
          >
            {more.label} →
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/** Chip row of related internal links. */
export function ChipLinks({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="container-page pb-16">
      <p className="eyebrow">{label}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {links.map((link) => (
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
  );
}
