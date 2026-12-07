import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/listing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Order Custom Teamwear",
  description:
    "How custom teamwear ordering works in six steps: inquiry, quotation and mock-up, approval, payment, production and delivery. No payment until you approve.",
  alternates: { canonical: "/how-to-order" },
};

const FAQS = [
  {
    q: "What is the minimum order?",
    a: "Orders start from 10 pieces per style. Different styles can be combined into one team order with one invoice and one shipment.",
  },
  {
    q: "How quickly do you reply?",
    a: "You receive unit pricing and a digital mock-up within one working day of your inquiry, Monday to Saturday during business hours.",
  },
  {
    q: "How long does production take?",
    a: "Production runs from 15 days after mock-up approval and payment. The exact schedule for your order is confirmed in your quotation before you commit.",
  },
  {
    q: "Do we pay before seeing the design?",
    a: "No. Nothing goes into production and no payment is required before you approve the quotation and design mock-up in writing.",
  },
];

const STEPS = [
  {
    title: "1. Submit your inquiry",
    text: "Browse the catalog, pick your styles and add a size breakdown per player, or email us directly. Submitting an inquiry is free and without obligation.",
  },
  {
    title: "2. Requirement review",
    text: "We review your products, sizes, colors, artwork and deadline. If anything is unclear we come back to you with questions before quoting.",
  },
  {
    title: "3. Quotation & design mock-up",
    text: "You receive unit pricing based on your size mix and a digital mock-up showing your colors, logo, player names and numbers.",
  },
  {
    title: "4. Your approval",
    text: "You confirm the mock-up, quantities and pricing. Nothing goes into production before your written approval.",
  },
  {
    title: "5. Payment",
    text: "After approval we issue a proforma invoice. Production starts once the payment is received.",
  },
  {
    title: "6. Production & delivery",
    text: "Your order moves into production with in-process quality checks, then ships to your destination. We confirm the production schedule with you before you commit.",
  },
];

export default function HowToOrderPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "How to order", href: "/how-to-order" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            How to order
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            How to order custom teamwear
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            Every team order follows the same transparent process, from inquiry
            to delivery. No payment is required until you approve your quotation
            and design mock-up.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Six steps from inquiry to delivery
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.title}
              className="rounded-2xl border border-clay bg-white p-6"
            >
              <h3 className="text-sm font-black uppercase tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-ink/70">
          Need to collect sizes first? Use the{" "}
          <Link
            href="/resources/team-uniform-size-list-template"
            className="font-semibold underline underline-offset-4"
          >
            team uniform size list template
          </Link>{" "}
          and the{" "}
          <Link
            href="/customization/team-roster-ordering"
            className="font-semibold underline underline-offset-4"
          >
            roster ordering guide
          </Link>
          .
        </p>
      </section>

      <section className="bg-bone py-14">
        <div className="container-page max-w-3xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Common questions about ordering
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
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
        </div>
      </section>

      <section className="container-page py-16">
        <div className="rounded-3xl bg-ink p-10 text-white">
          <h2 className="text-2xl font-black uppercase tracking-tight">
            Ready to start?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
            Build an inquiry list from the catalog with your size breakdown, or
            email us with your team requirements. We usually reply with a first
            quote and mock-up within one working day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/inquiry" className="btn-primary">
              Start an inquiry
            </Link>
            <a
              href={`mailto:${SITE.email}?subject=Custom%20teamwear%20inquiry`}
              className="btn-ghost"
            >
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
