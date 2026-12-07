import Link from "next/link";
import type { Metadata } from "next";
import {
  articles,
  articleCategoryMeta,
  getArticlesByCategory,
  type ArticleCategory,
} from "@/data/articles";
import { BreadcrumbJsonLd } from "@/components/listing";

const CATEGORY_ORDER: ArticleCategory[] = [
  "buying-guides",
  "fabrics-processes",
  "sport-guides",
  "case-studies",
];

export const metadata: Metadata = {
  title: "Teamwear Buying Guides & Resources",
  description:
    "Practical guides for custom team uniforms: MOQ, lead times, costs, artwork rules, sizing rosters and per-sport kit advice for schools, clubs and small teams.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
        ]}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
            <Link href="/" className="transition hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Resources</span>
          </nav>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Teamwear Buying Guides &amp; Resources
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
            Everything you need before ordering custom team uniforms — minimum
            quantities, lead times, cost drivers, artwork rules and per-sport
            kit advice. Written for schools, clubs and small teams.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="space-y-12">
          {CATEGORY_ORDER.map((category) => {
            const items = getArticlesByCategory(category);
            if (items.length === 0) return null;
            const meta = articleCategoryMeta[category];
            return (
              <div key={category}>
                <div className="border-b border-clay pb-3">
                  <h2 className="text-2xl font-black uppercase tracking-tight">
                    {meta.label}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{meta.blurb}</p>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/resources/${article.slug}`}
                      className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(12,15,13,0.45)]"
                    >
                      <h3 className="text-lg font-bold leading-snug group-hover:text-ink/80">
                        {article.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/65">
                        {article.metaDescription}
                      </p>
                      <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">
                        Read guide <span aria-hidden>→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-dashed border-clay bg-white/60 p-6 text-sm leading-6 text-ink/70">
          Looking for quick answers?{" "}
          <Link
            href="/faq"
            className="font-semibold underline underline-offset-4"
          >
            Browse the FAQ center
          </Link>{" "}
          or{" "}
          <Link
            href="/inquiry"
            className="font-semibold underline underline-offset-4"
          >
            request a team quotation
          </Link>{" "}
          — we reply within one working day.
        </div>
      </section>
    </>
  );
}

export const revalidate = false;
