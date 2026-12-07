import type { Metadata } from "next";
import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import { BreadcrumbJsonLd } from "@/components/listing";
import { comboContent } from "@/data/combo-content";
import { getProductsByCombo, getSportsIndex, getTypeNav } from "@/lib/data";

export const metadata: Metadata = {
  title: "Custom Teamwear by Sport: Basketball, Soccer, Volleyball & More",
  description:
    "Browse custom teamwear by sport: basketball uniforms, soccer kits, volleyball jerseys, racket sports, running and rowing — customized with your logo.",
  alternates: { canonical: "/sports" },
};

export default function SportsPage() {
  const categoryList = getSportsIndex();
  const typeList = getTypeNav().filter((type) => type.count > 0);
  const combos = comboContent
    .map((combo) => ({ ...combo, count: getProductsByCombo(combo.sportSlug, combo.typeSlug).length }))
    .filter((combo) => combo.count > 0);

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Teamwear by sport", href: "/sports" },
        ]}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Shop by sport
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Custom teamwear by sport
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            Every style can be customized with your team colors, logo, player
            names and numbers. Pick a sport to see the full range.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/inquiry" className="btn-primary">
              Request a team quote
            </Link>
            <Link href="/how-to-order" className="btn-ghost">
              How ordering works
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryList.map((category) => (
            <CategoryCard
              key={category.slug}
              slug={category.slug}
              name={category.name}
              count={category.count}
              cover={category.cover}
            />
          ))}
        </div>
      </section>

      <section className="bg-bone py-14">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Shop by product type</p>
              <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                Looking for a specific garment?
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
            >
              View all product types →
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {typeList.map((type) => (
              <Link
                key={type.slug}
                href={`/${type.slug}`}
                className="rounded-2xl border border-clay bg-white px-4 py-5 text-center text-sm font-bold uppercase tracking-wide text-ink/80 transition hover:border-ink hover:text-ink"
              >
                {type.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div>
          <p className="eyebrow">Sport + garment</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Popular sport-specific ranges
          </h2>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {combos.map((combo) => (
            <Link
              key={`${combo.sportSlug}/${combo.typeSlug}`}
              href={`/${combo.sportSlug}/${combo.typeSlug}`}
              className="rounded-2xl border border-clay bg-white px-4 py-5 transition hover:border-ink"
            >
              <span className="block text-sm font-bold uppercase tracking-wide text-ink/85">
                {combo.name}
              </span>
              <span className="mt-1 block text-xs text-muted">{combo.count} styles</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
