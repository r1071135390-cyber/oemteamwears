import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/listing";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Teamwear for every organization",
  description:
    "Custom teamwear for amateur teams, schools, academies, leagues, running clubs, tournaments, corporate teams, gyms and university clubs.",
  alternates: { canonical: "/teamwear-for" },
};

export default function TeamwearForPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Who we serve", href: "/teamwear-for" },
        ]}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Who we serve
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Teamwear for every organization
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            Any group that dresses people as one team — from weekend football
            squads to schools, academies, tournaments, companies and campus
            clubs. Same catalogue, same customization, sized to your order.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <Link
              key={audience.slug}
              href={`/teamwear-for/${audience.slug}`}
              className="group flex flex-col rounded-2xl border border-clay bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(12,15,13,0.45)]"
            >
              <h2 className="text-lg font-black uppercase tracking-tight">
                {audience.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                {audience.headline}
              </p>
              <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition group-hover:text-ink">
                Learn more <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
