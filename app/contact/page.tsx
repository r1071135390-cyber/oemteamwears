import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/listing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote for custom team sportswear. Send your sport, quantity, deadline and any reference artwork.",
  alternates: { canonical: "/contact" },
};

const checklist = [
  "Sport and product type (jersey, shorts, set, training wear)",
  "Quantity per size — youth and adult",
  "Team colors, crest and sponsor logos",
  "Names and numbers, if needed",
  "Delivery date and destination",
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Tell us about your team
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            The more detail you send, the faster we can quote. Email us and we
            will reply with pricing, lead time and a mock-up.
          </p>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight">
            What to include
          </h2>
          <ul className="mt-6 space-y-4">
            {checklist.map((item, index) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-clay bg-white p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-volt">
                  {index + 1}
                </span>
                <span className="text-sm leading-6 text-ink/75">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-ink p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Email us
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 block text-xl font-bold text-volt break-all"
          >
            {SITE.email}
          </a>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Phone / WhatsApp / WeChat
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-3 block text-xl font-bold text-volt"
          >
            {SITE.phone}
          </a>
          <p className="mt-2 text-sm leading-6 text-white/60">
            The same number is used for phone calls, WhatsApp messages and
            WeChat. Business hours: {SITE.businessHours}.
          </p>
          <p className="mt-6 text-sm leading-6 text-white/60">
            We usually reply with a first quote and a design mock-up within one
            working day. Team orders are quoted per size mix, not per unit.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=Custom%20teamwear%20quote%20request`}
            className="btn-primary mt-8 w-full"
          >
            Email a quote request
          </a>
          <a
            href={SITE.whatsappHref}
            className="btn-ghost mt-3 w-full border border-white/25 text-center"
          >
            Chat on WhatsApp →
          </a>
          <Link
            href="/inquiry"
            className="mt-3 block text-center text-sm font-semibold text-white/70 underline underline-offset-4 transition hover:text-white"
          >
            Or build an inquiry list from the catalog →
          </Link>
        </div>
      </section>
    </>
  );
}
