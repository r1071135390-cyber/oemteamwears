import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/listing";
import { getTypeNav } from "@/lib/data";

export const metadata: Metadata = {
  title: "Custom teamwear by product type",
  description:
    "Browse custom teamwear by type: uniform sets, jerseys, training wear, shorts, pants, polos, jackets, hoodies and more — customized with your logo.",
  alternates: { canonical: "/products" },
};

export default function ProductsIndexPage() {
  const typeList = getTypeNav();

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Teamwear", href: "/products" },
        ]}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Product types
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Explore our teamwear
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            Game uniforms, training wear, tracksuits, jackets and team sets —
            every type customizable with your colors, logo, names and numbers.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {typeList.map((type) => (
            <Link
              key={type.slug}
              href={`/${type.slug}`}
              className="group flex flex-col rounded-2xl border border-clay bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(12,15,13,0.45)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-black uppercase tracking-tight">
                  {type.name}
                </h2>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {type.count}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                {type.description}
              </p>
              <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition group-hover:text-ink">
                Browse styles <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-clay bg-white/60 p-6 text-sm leading-6 text-ink/70">
          Want to browse by sport instead?{" "}
          <Link href="/sports" className="font-semibold underline underline-offset-4">
            View all sports →
          </Link>
          <br />
          Looking for jackets, hoodies and casual off-court pieces?{" "}
          <Link href="/sportswear" className="font-semibold underline underline-offset-4">
            Browse the sportswear range →
          </Link>
        </div>
      </section>
    </>
  );
}
