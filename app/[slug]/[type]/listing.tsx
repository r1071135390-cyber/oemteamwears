import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  BreadcrumbJsonLd,
  ChipLinks,
  GridSection,
  HeroCta,
  LinkCardSection,
  OrderingSection,
  SportFaqSection,
  pageHref,
  resolvePage,
  sharedFaqs,
} from "@/components/listing";
import {
  getProductsByCombo,
  getSportCountsByType,
  getTypeCountsBySport,
  paginate,
  PER_PAGE,
} from "@/lib/data";
import { comboContent, getCombo } from "@/data/combo-content";
import { sportPages, typePageBySlug } from "@/lib/taxonomy";

function sportNameOf(slug: string) {
  return sportPages.find((sport) => sport.slug === slug)?.name ?? slug;
}

function totalPagesOf(sport: string, type: string) {
  return paginate(getProductsByCombo(sport, type), 1, PER_PAGE).totalPages;
}

export function generateStaticParams() {
  return comboContent.map((combo) => ({
    slug: combo.sportSlug,
    type: combo.typeSlug,
  }));
}

/** Pages 2..N of every combo listing, prerendered at /<sport>/<type>/page/<n>. */
export function paginatedStaticParams() {
  return comboContent.flatMap((combo) =>
    Array.from(
      { length: totalPagesOf(combo.sportSlug, combo.typeSlug) - 1 },
      (_, index) => ({
        slug: combo.sportSlug,
        type: combo.typeSlug,
        page: String(index + 2),
      }),
    ),
  );
}

export function comboMetadata(
  sport: string,
  type: string,
  pageParam?: string,
): Metadata {
  const combo = getCombo(sport, type);
  if (!combo) return { title: "Page not found" };

  const basePath = `/${sport}/${type}`;
  const { page, redirectTo } = resolvePage(
    basePath,
    pageParam,
    totalPagesOf(sport, type),
  );
  let canonical = basePath;
  let pageSuffix = "";
  if (!redirectTo && page > 1) {
    canonical = pageHref(basePath, page);
    pageSuffix = ` – Page ${page}`;
  }
  // Pages 2..N get their own description so they do not duplicate page 1.
  const pageNote = pageSuffix
    ? ` Page ${page} of ${totalPagesOf(sport, type)}.`
    : "";

  const empty = getProductsByCombo(sport, type).length === 0;
  return {
    title: `${combo.title}${pageSuffix}`,
    description: `${combo.description}${pageNote}`,
    alternates: { canonical },
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Body of app/[slug]/[type] (page 1) and app/[slug]/[type]/page/[page]
 * (later pages). Both routes are fully prerendered.
 */
export async function renderCombo(sport: string, type: string, pageParam?: string) {
  const combo = getCombo(sport, type);
  if (!combo) notFound();

  const basePath = `/${sport}/${type}`;
  const { page, redirectTo } = resolvePage(
    basePath,
    pageParam,
    totalPagesOf(sport, type),
  );
  if (redirectTo) permanentRedirect(redirectTo);

  const all = getProductsByCombo(sport, type);
  const result = paginate(all, page, PER_PAGE);
  const sportName = sportNameOf(sport);
  const typePage = typePageBySlug.get(type);
  const typeName = typePage?.name ?? type;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Sports", href: "/sports" },
    { name: sportName, href: `/${sport}` },
    { name: combo.name, href: basePath },
  ];
  const faqs = [...sharedFaqs(combo.name.toLowerCase()), ...combo.faqs];

  // Other landing pages of the same sport (garments), linking to the combo
  // page when one exists and to the type page otherwise.
  const byGarment = getTypeCountsBySport(sport)
    .filter((entry) => entry.typeSlug !== type)
    .map((entry) => {
      const other = getCombo(sport, entry.typeSlug);
      return other
        ? { href: `/${sport}/${entry.typeSlug}`, label: other.name, note: `${entry.count} styles` }
        : {
            href: `/${entry.typeSlug}`,
            label: `${sportName} ${typePageBySlug.get(entry.typeSlug)?.name ?? entry.typeSlug}`,
            note: `${entry.count} styles`,
          };
    });

  // The same garment in other sports.
  const bySport = getSportCountsByType(type)
    .filter((entry) => entry.sportSlug !== sport)
    .map((entry) => {
      const other = getCombo(entry.sportSlug, type);
      return other
        ? { href: `/${entry.sportSlug}/${type}`, label: other.name, note: `${entry.count} styles` }
        : {
            href: `/${entry.sportSlug}`,
            label: sportNameOf(entry.sportSlug),
            note: `${entry.count} ${typeName.toLowerCase()} styles`,
          };
    });

  return (
    <>
      <BreadcrumbJsonLd crumbs={crumbs} />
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
            <Link href={`/${sport}`} className="transition hover:text-volt">
              {sportName}
            </Link>
            <span>/</span>
            <span className="text-white/70">{combo.name}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
                {combo.h1}
              </h1>
              <div className="mt-4 space-y-3">
                {combo.intro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="max-w-3xl text-sm leading-6 text-white/60"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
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
        basePath={basePath}
        page={result.page}
        totalPages={result.totalPages}
      />
      <section className="bg-bone py-12">
        <div className="container-page max-w-3xl space-y-10">
          {combo.sections.map((section) => (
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
      <LinkCardSection
        eyebrow={`More ${sportName.toLowerCase()} teamwear`}
        heading={`Shop ${sportName} by garment`}
        items={byGarment}
        more={{ href: `/${sport}`, label: `All ${sportName} teamwear` }}
      />
      <LinkCardSection
        eyebrow={`More ${typeName.toLowerCase()}`}
        heading={`Shop ${typeName} by sport`}
        items={bySport}
        more={{ href: `/${type}`, label: `All ${typeName.toLowerCase()}` }}
      />
      {result.total > 0 ? (
        <>
          <OrderingSection />
          <SportFaqSection faqs={faqs} />
          <ChipLinks label="Related guides & customization" links={combo.links} />
        </>
      ) : null}
    </>
  );
}
