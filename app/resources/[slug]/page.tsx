import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  articleCategoryMeta,
  articles,
  getArticleBySlug,
  type Article,
  type ArticleImage,
} from "@/data/articles";
import { SITE } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/listing";

const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]+|https?:\/\/[^)\s]+)\)/g;
const LINK_CLASS =
  "font-semibold text-ink underline underline-offset-4 hover:text-ink/80";

/** Renders plain text, turning [label](href) tokens into internal or external links. */
function renderWithLinks(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = LINK_PATTERN.exec(text))) {
    const start = match.index;
    if (start > cursor) nodes.push(text.slice(cursor, start));
    const [token, label, href] = match;
    nodes.push(
      href.startsWith("/") ? (
        <Link key={start} href={href} className={LINK_CLASS}>
          {label}
        </Link>
      ) : (
        <a
          key={start}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
        >
          {label}
        </a>
      )
    );
    cursor = start + token.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

function ArticleFigure({
  image,
  eager = false,
}: {
  image: ArticleImage;
  eager?: boolean;
}) {
  return (
    <figure className="mx-auto mt-8 max-w-xl">
      <img
        src={image.src}
        alt={image.alt}
        width={800}
        height={800}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full rounded-2xl border border-clay bg-white object-contain"
      />
      {image.caption ? (
        <figcaption className="mt-2 text-xs leading-5 text-ink/70">
          {renderWithLinks(image.caption)}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function generateStaticParams(): { slug: string }[] {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: { canonical: `/resources/${article.slug}` },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      type: "article",
      publishedTime: article.datePublished,
      ...(article.hero
        ? {
            images: [
              {
                url: article.hero.src,
                width: 800,
                height: 800,
                alt: article.hero.alt,
              },
            ],
          }
        : {}),
    },
  };
}

function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.datePublished,
        ...(article.hero ? { image: [`${SITE.url}${article.hero.src}`] } : {}),
        author: { "@type": "Organization", name: SITE.name },
        publisher: {
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
        },
        mainEntityOfPage: `${SITE.url}/resources/${article.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = articleCategoryMeta[article.category];

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
          { name: article.title, href: `/resources/${article.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(article)),
        }}
      />
      <article>
        <section className="bg-ink py-12 text-white">
          <div className="container-page">
            <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
              <Link href="/" className="transition hover:text-volt">
                Home
              </Link>
              <span>/</span>
              <Link href="/resources" className="transition hover:text-volt">
                Resources
              </Link>
              <span>/</span>
              <span className="text-white/70">{category.label}</span>
            </nav>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/50">
              Published{" "}
              <time dateTime={article.datePublished}>
                {new Date(article.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </p>
          </div>
        </section>

        <div className="container-page grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="max-w-3xl">
            <div className="rounded-2xl border-l-4 border-volt bg-bone p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/70">
                Quick answer
              </p>
              <p className="mt-3 text-[15px] font-medium leading-7 text-ink/85">
                {renderWithLinks(article.quickAnswer)}
              </p>
            </div>

            {article.hero ? <ArticleFigure image={article.hero} eager /> : null}

            {article.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-2xl font-black tracking-tight text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mt-4 leading-7 text-ink/75">
                    {renderWithLinks(paragraph)}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-4 space-y-2 pl-5 leading-7 text-ink/75 [&>li]:list-disc">
                    {section.bullets.map((bullet, index) => (
                      <li key={index}>{renderWithLinks(bullet)}</li>
                    ))}
                  </ul>
                ) : null}
                {section.image ? <ArticleFigure image={section.image} /> : null}
              </section>
            ))}

            <section className="mt-12">
              <h2 className="text-2xl font-black tracking-tight text-ink">
                Frequently asked questions
              </h2>
              <div className="mt-4 divide-y divide-clay rounded-2xl border border-clay bg-white">
                {article.faqs.map((faq) => (
                  <div key={faq.q} className="p-5">
                    <h3 className="font-bold text-ink">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/70">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-clay bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/70">
                Related guides
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {article.internalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="leading-6 text-ink/75 underline-offset-4 hover:text-ink hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-volt p-5 text-ink">
              <p className="text-sm font-bold uppercase tracking-[0.12em]">
                Ready to order?
              </p>
              <p className="mt-2 text-sm leading-6">
                Send your roster and design ideas — mock-up and quotation within
                one working day. MOQ from 10 pcs per style.
              </p>
              <Link
                href="/inquiry"
                className="mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-ink/85"
              >
                Start a team order →
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
