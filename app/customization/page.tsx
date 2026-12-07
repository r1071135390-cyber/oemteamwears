import type { Metadata } from "next";
import Link from "next/link";
import { customizationOptions } from "@/lib/customization";
import { BreadcrumbJsonLd } from "@/components/listing";

export const metadata: Metadata = {
  title: "Teamwear Customization: Logos, Colors, Names & Numbers",
  description:
    "Customize any catalogue style with your team logo, colors, player names and numbers — or send us your own design. Mock-up approval before every production run.",
  alternates: { canonical: "/customization" },
};

export default function CustomizationIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Customization", href: "/customization" },
        ]}
      />
      <section className="bg-ink py-12 text-white">
        <div className="container-page">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
            <Link href="/" className="transition hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Customization</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Customize your teamwear
            </h1>
            <p className="mt-4 text-sm leading-6 text-white/60">
              Every catalogue style can be customized with your team identity.
              Pick a starting point below — logo, colors, names and numbers, or
              a design of your own. You approve a mock-up before anything is
              produced.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {customizationOptions.map((option) => (
            <Link
              key={option.slug}
              href={`/customization/${option.slug}`}
              className="group rounded-3xl border border-clay bg-white p-7 transition hover:border-ink"
            >
              <h2 className="text-lg font-black uppercase tracking-tight">
                {option.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-muted">
                {option.headline}
              </p>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                {option.description}
              </p>
              <span className="mt-5 inline-block text-sm font-bold uppercase tracking-wide text-ink/70 transition group-hover:text-ink">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
