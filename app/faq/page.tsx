import Link from "next/link";
import type { Metadata } from "next";
import { audiences } from "@/lib/audiences";
import { sportContent } from "@/data/sport-content";
import { articles } from "@/data/articles";
import { SITE } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/listing";

export const metadata: Metadata = {
  title: "Custom Teamwear FAQ — MOQ, Lead Times, Artwork & Sizing",
  description:
    "Answers to common custom teamwear questions: minimum order quantity, lead times, artwork requirements, mixed-size rosters and how quotations work.",
  alternates: { canonical: "/faq" },
};

type FaqGroup = { heading: string; items: { q: string; a: string }[] };

const faqGroups: FaqGroup[] = [
  {
    heading: "Ordering & MOQ",
    items: [
      {
        q: "What is your minimum order quantity?",
        a: "Team orders start from 10 pieces per style. Because each piece is produced to your roster, you can mix sizes freely within that minimum.",
      },
      {
        q: "Can we order different products together?",
        a: "Yes. Jerseys, shorts, training wear and jackets can be combined into one coordinated team order with one invoice and one shipment.",
      },
      {
        q: "How do we start an order?",
        a: "Pick a style from the catalogue, then send us your roster, colors and artwork through the inquiry page. We reply with a digital mock-up and a quotation within one working day.",
      },
    ],
  },
  {
    heading: "Lead Times & Production",
    items: [
      {
        q: "How long does production take?",
        a: "Production lead time starts from 15 days and depends on the product, customization level and quantity. We confirm the exact schedule with your quotation.",
      },
      {
        q: "Do we approve the design before production?",
        a: "Yes. Every order receives a digital mock-up for your approval before anything enters production.",
      },
    ],
  },
  {
    heading: "Customization & Artwork",
    items: [
      {
        q: "What can be customized?",
        a: "Team colors, club and school logos, player names, player numbers, sponsor graphics and custom artwork can all be applied to your chosen style.",
      },
      {
        q: "Can you use our own design?",
        a: "Yes. Send your artwork or a reference photo and we will match it, or adapt one of our existing styles to your team identity.",
      },
      {
        q: "What artwork should we send?",
        a: "Vector files (AI, EPS, PDF) give the cleanest result. If you only have a photo or bitmap, send the highest-resolution version you have and we will advise.",
      },
    ],
  },
  {
    heading: "Sizing & Rosters",
    items: [
      {
        q: "Can every player have a different size?",
        a: "Yes. Mixed-size team orders are our specialty: submit a size list per player and we produce to your roster, not to fixed size runs.",
      },
      {
        q: "Can youth and adult sizes be mixed in one order?",
        a: "Yes. Youth and adult sizes can be combined in a single run as long as the total meets the minimum for the style.",
      },
    ],
  },
];

// Sport-specific Q&A pulled verbatim from the sport pages.
const sportFaqGroups: FaqGroup[] = sportContent.map((sport) => ({
  heading: sport.h1,
  items: sport.faqs,
}));

// Audience-specific Q&A pulled verbatim from the audience pages.
const audienceFaqGroups: FaqGroup[] = audiences.map((audience) => ({
  heading: `For ${audience.name}`,
  items: audience.faqs,
}));

// Article-level Q&A, one to two highlights per guide.
const articleFaqGroup: FaqGroup = {
  heading: "From our buying guides",
  items: articles.flatMap((article) => article.faqs.slice(0, 1)),
};

const allGroups: FaqGroup[] = [
  ...faqGroups,
  articleFaqGroup,
  ...sportFaqGroups,
  ...audienceFaqGroups,
];

function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allGroups
      .flatMap((group) => group.items)
      .map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
  };
}

export default function FaqPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
            <Link href="/" className="transition hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">FAQ</span>
          </nav>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Custom Teamwear FAQ
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
            Common questions about ordering custom team uniforms — minimum
            quantities, lead times, artwork, sizing and quotations. Can't find
            your answer? Ask us on{" "}
            <a
              href={SITE.whatsappHref}
              className="text-volt underline underline-offset-4"
            >
              WhatsApp
            </a>{" "}
            or email {SITE.email}.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="max-w-3xl space-y-12">
          {allGroups.map((group, groupIndex) => (
            <div key={`${group.heading}-${groupIndex}`}>
              <h2 className="border-b border-clay pb-3 text-2xl font-black tracking-tight">
                {group.heading}
              </h2>
              <div className="divide-y divide-clay">
                {group.items.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="font-bold text-ink">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/70">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-dashed border-clay bg-white/60 p-6 text-sm leading-6 text-ink/70">
            Planning a full team order?{" "}
            <Link
              href="/how-to-order"
              className="font-semibold underline underline-offset-4"
            >
              See how ordering works
            </Link>
            , browse our{" "}
            <Link
              href="/resources"
              className="font-semibold underline underline-offset-4"
            >
              buying guides
            </Link>
            , or{" "}
            <Link
              href="/inquiry"
              className="font-semibold underline underline-offset-4"
            >
              request a quotation
            </Link>{" "}
            — replies within one working day.
          </div>
        </div>
      </section>
    </>
  );
}
