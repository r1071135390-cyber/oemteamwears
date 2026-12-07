import type { Metadata } from "next";
import Link from "next/link";
import { getSportNav, products } from "@/lib/data";
import { SITE } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/listing";

export const metadata: Metadata = {
  title: "About us",
  description:
    "OEM Teamwears supplies custom sports uniforms and teamwear across seven sports, with in-house printing, name & number personalization and flexible team ordering.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const categoryList = getSportNav().filter((c) => c.count > 0);
  const total = products.length;

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About us", href: "/about" },
        ]}
      />
      <section className="bg-ink py-16 text-white">
        <div className="container-page max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            About us
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
            A sportswear partner for teams that care how they look.
          </h1>
          <p className="mt-6 text-sm leading-7 text-white/65">
            We design and supply custom uniforms and teamwear for schools,
            sports clubs, amateur teams and sports academies. Our catalogue
            covers basketball, soccer, volleyball, racket sports, running,
            track &amp; field and rowing.
          </p>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight">
            From blank kit to match-ready
          </h2>
          <p className="mt-5 text-sm leading-7 text-ink/70">
            Every style in the catalogue can be adapted to your team. Choose a
            base design, send us your crest and colors, and we handle the print
            and production. Player names and numbers are added per roster, so
            mixed-size squads can order together.
          </p>
          <p className="mt-4 text-sm leading-7 text-ink/70">
            Need something that is not in the catalogue? Send a reference photo
            and we will work from it.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white p-6">
            <p className="text-3xl font-black">{total}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">
              styles in catalogue
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <p className="text-3xl font-black">{categoryList.length}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">
              sports covered
            </p>
          </div>
          <div className="rounded-2xl bg-volt p-6">
            <p className="text-3xl font-black">1:1</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink/60">
              mock-up before production
            </p>
          </div>
          <div className="rounded-2xl bg-ink p-6 text-white">
            <p className="text-3xl font-black">Team</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/50">
              mixed-size orders welcome
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bone py-16">
        <div className="container-page max-w-3xl">
          <p className="eyebrow">Who operates OEM Teamwears</p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight">
            The company behind the catalogue
          </h2>
          <p className="mt-5 text-sm leading-7 text-ink/70">
            OEM Teamwears is operated by {SITE.operator}, a China-based company
            with experience in apparel and accessories supply chain
            management, product development support, decoration services,
            quality control and international business operations.
          </p>
          <p className="mt-4 text-sm leading-7 text-ink/70">
            It is the teamwear division of a multi-brand apparel and
            accessories business serving customers in North America, Europe,
            Australia and other markets, alongside three sister brands:{" "}
            <a
              href="https://oembagsfactory.com"
              className="font-semibold underline underline-offset-4"
            >
              OEM Bags Factory
            </a>{" "}
            (custom-branded bags),{" "}
            <a
              href="https://oemtshirts.com"
              className="font-semibold underline underline-offset-4"
            >
              OMT-Shirts
            </a>{" "}
            (blank and decorated apparel) and SublimApparel (full-sublimation
            custom garments). All four draw on the same Yiwu-based supplier
            network and export operations.
          </p>
        </div>
      </section>

      <section className="container-page pb-16">
        <p className="eyebrow">Where we play</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {categoryList.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="rounded-full border border-clay bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
