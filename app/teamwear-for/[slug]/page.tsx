import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { BreadcrumbJsonLd } from "@/components/listing";
import { audiences, audienceBySlug, audienceExtras } from "@/lib/audiences";
import {
  customizationBySlug,
  type Customization,
} from "@/lib/customization";
import { getStylePicks } from "@/lib/data";
import { getArticleBySlug, type Article } from "@/data/articles";
import { typePages } from "@/lib/taxonomy";
import { SITE } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return audiences.map((audience) => ({ slug: audience.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const audience = audienceBySlug.get(slug);
  if (!audience) return { title: "Not found" };

  return {
    title: audience.title,
    description: audience.description,
    alternates: { canonical: `/teamwear-for/${slug}` },
  };
}

export default async function AudiencePage({ params }: PageProps) {
  const { slug } = await params;
  const audience = audienceBySlug.get(slug);
  if (!audience) notFound();

  const extra = audienceExtras[slug];
  const faqs = [...audience.faqs, ...(extra ? [extra.faq] : [])];

  // Catalogue styles per range, dropping ranges that have no products yet.
  const styleGroups = (extra?.styles ?? [])
    .map((group) => ({ ...group, products: getStylePicks(group) }))
    .filter((group) => group.products.length > 0);

  const guides = (extra?.articles ?? [])
    .map((articleSlug) => getArticleBySlug(articleSlug))
    .filter((article): article is Article => article !== undefined);
  const options = (extra?.customization ?? [])
    .map((optionSlug) => customizationBySlug.get(optionSlug))
    .filter((option): option is Customization => option !== undefined);

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Who we serve", href: "/teamwear-for" },
          { name: audience.name, href: `/teamwear-for/${slug}` },
        ]}
      />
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
      <section className="bg-ink py-12 text-white">
        <div className="container-page">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
            <Link href="/" className="transition hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <Link href="/teamwear-for" className="transition hover:text-volt">
              Who we serve
            </Link>
            <span>/</span>
            <span className="text-white/70">{audience.name}</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {audience.headline}
            </h1>
            <p className="mt-4 text-sm leading-6 text-white/60">
              {audience.description}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 gap-10 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-5">
          {audience.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm leading-7 text-ink/75">
              {paragraph}
            </p>
          ))}
          <div className="rounded-2xl border border-clay bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              What {audience.name.toLowerCase()} usually order
            </p>
            <ul className="mt-4 space-y-3">
              {audience.orders.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-ink/75">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          {audience.why.map((point) => (
            <div key={point.title} className="rounded-2xl bg-bone p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide">
                {point.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink/70">{point.text}</p>
            </div>
          ))}
          <Link href="/inquiry" className="btn-primary w-full text-center">
            Start your team inquiry
          </Link>
          <Link
            href="/contact"
            className="block text-center text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Have questions? Contact us first →
          </Link>
        </div>
      </section>

      {styleGroups.length > 0 ? (
        <section className="bg-bone py-12">
          <div className="container-page">
            <p className="eyebrow">Start from our catalogue</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Styles {audience.name.toLowerCase()} start from
            </h2>
            {styleGroups.map((group) => (
              <div key={group.href} className="mt-8 first:mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em]">
                    {group.label}
                  </h3>
                  <Link
                    href={group.href}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    View all →
                  </Link>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {group.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {extra ? (
        <section className="container-page max-w-3xl py-12">
          <p className="eyebrow">Guide</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            {extra.guide.heading}
          </h2>
          <div className="mt-4 space-y-3">
            {extra.guide.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-sm leading-7 text-ink/70">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {/* Shared trust block — approved promises only, no invented numbers */}
      <section className="bg-bone py-12">
        <div className="container-page">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            What you can expect on every order
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Mock-up before production",
                text: "Your design, colors and print layout are approved on a digital mock-up before anything is produced.",
              },
              {
                title: "Roster-based sizes",
                text: "Every piece is produced to your size list — mixed youth and adult sizes in one order are normal.",
              },
              {
                title: "One combined order",
                text: "Jerseys, training wear and jackets ship as one coordinated team order with one invoice.",
              },
              {
                title: "Reply within one working day",
                text: `Our promise: ${SITE.responsePromise}, Monday to Saturday during business hours.`,
              },
            ].map((point) => (
              <div key={point.title} className="rounded-2xl border border-clay bg-white p-6">
                <h3 className="text-sm font-bold uppercase tracking-wide">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <p className="eyebrow">Start from our catalogue</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Browse by product type
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {typePages.map((type) => (
            <Link
              key={type.slug}
              href={`/${type.slug}`}
              className="rounded-2xl border border-clay bg-white px-4 py-5 text-center text-sm font-bold uppercase tracking-wide text-ink/80 transition hover:border-ink hover:text-ink"
            >
              {type.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-bone py-12">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Related guides</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Read before you order
            </h2>
            <div className="mt-6 space-y-3">
              {guides.map((article) => (
                <Link
                  key={article.slug}
                  href={`/resources/${article.slug}`}
                  className="block rounded-2xl border border-clay bg-white p-5 transition hover:border-ink"
                >
                  <span className="block text-sm font-bold text-ink">
                    {article.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    {article.metaDescription}
                  </span>
                </Link>
              ))}
              <Link
                href="/resources"
                className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                All guides →
              </Link>
            </div>
          </div>
          <div>
            <p className="eyebrow">Customization</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Make it yours
            </h2>
            <div className="mt-6 space-y-3">
              {options.map((option) => (
                <Link
                  key={option.slug}
                  href={`/customization/${option.slug}`}
                  className="block rounded-2xl border border-clay bg-white p-5 transition hover:border-ink"
                >
                  <span className="block text-sm font-bold text-ink">
                    {option.name}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    {option.description}
                  </span>
                </Link>
              ))}
              <Link
                href="/customization"
                className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                All customization options →
              </Link>
            </div>
          </div>
        </div>
      </section>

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
