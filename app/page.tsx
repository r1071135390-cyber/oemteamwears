import Link from "next/link";
import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import {
  getSportNav,
  getTypeNav,
  getProductsByTaxonomySport,
  getProductBySlug,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Custom Teamwear Manufacturer | Low MOQ From 10 Pcs",
  description:
    "Custom team uniforms for schools, clubs and small teams. 1,400+ ready styles, MOQ from 10 pcs, digital mock-up before production, quote in one working day.",
  alternates: { canonical: "/" },
};

const AUDIENCE_ENTRIES = [
  { href: "/teamwear-for/schools", label: "Schools & Colleges" },
  { href: "/teamwear-for/amateur-sports-teams", label: "Sports Clubs" },
  { href: "/teamwear-for/sports-academies", label: "Sports Academies" },
  { href: "/teamwear-for/tournament-organizers", label: "Events & Tournaments" },
  { href: "/teamwear-for/corporate-sports-teams", label: "Corporate Teams" },
  { href: "/teamwear-for/community-sports-leagues", label: "Community Teams" },
];

const STEPS = [
  {
    title: "Choose your style",
    text: "Select a product from our existing collections.",
  },
  {
    title: "Add your team identity",
    text: "Upload your logo, choose colors and add names and numbers.",
  },
  {
    title: "Submit your team sizes",
    text: "Provide each player's size and personalization details.",
  },
  {
    title: "Approve your design",
    text: "Review and approve the digital mock-up before production.",
  },
  {
    title: "Production & delivery",
    text: "Your team order moves into production and shipping.",
  },
];

const OPTIONS = [
  "Team colors",
  "Club and school logos",
  "Player names",
  "Player numbers",
  "Sponsor graphics",
  "Custom artwork",
];

const SOLUTIONS = [
  {
    title: "Schools",
    href: "/teamwear-for/schools",
    text: "PE kits, inter-house teams and school club uniforms with your crest.",
  },
  {
    title: "Sports Clubs",
    href: "/teamwear-for/amateur-sports-teams",
    text: "Match kits and training wear for clubs of every level and budget.",
  },
  {
    title: "Sports Academies",
    href: "/teamwear-for/sports-academies",
    text: "Full academy programs — game uniforms, training wear and coaches' kit.",
  },
  {
    title: "Events & Tournaments",
    href: "/teamwear-for/tournament-organizers",
    text: "Participant shirts, volunteer apparel and team kits on one event timeline.",
  },
];

const FAQS = [
  {
    q: "What is your minimum order quantity?",
    a: "Orders start from 10 pieces per style. Every piece is produced to the size on your roster, so youth and adult sizes can be mixed within one order.",
  },
  {
    q: "Can every player have a different size?",
    a: "Yes. Mixed-size team orders are our specialty: submit a size list per player and we produce to your roster, not to fixed size runs.",
  },
  {
    q: "Can we add names and numbers?",
    a: "Yes — player names, numbers, sponsor graphics and logos can be applied to every piece, exactly as you send them.",
  },
  {
    q: "Can you use our own design?",
    a: "Absolutely. Send your artwork or a reference photo and we will match it, or adapt one of our existing styles to your identity.",
  },
  {
    q: "Can we order different products together?",
    a: "Yes. Jerseys, shorts, training wear and jackets can be combined into one coordinated team order with one invoice and one shipment.",
  },
  {
    q: "How long does production take?",
    a: "Production runs from 15 days after you approve the mock-up, with the exact schedule confirmed in your quotation. You receive pricing and a digital mock-up within one working day of your inquiry.",
  },
];

export default function HomePage() {
  const categoryList = getSportNav();
  const sportCount = categoryList.filter((c) => c.count > 0).length;
  const featured = [
    // "2089" (Style L35) is excluded: its cover photo is nearly identical to
    // "1976" (Style L26), also light-blue. Next distinct style is 1974.
    ...getProductsByTaxonomySport("basketball")
      .filter((p) => p.id !== "2089")
      .slice(0, 4),
    ...getProductsByTaxonomySport("soccer").slice(0, 4),
  ];
  const heroImage =
    getProductBySlug("basketball-1964")?.image ?? featured[0]?.image;

  return (
    <>
      {/* 01 · HERO */}
      <section className="bg-ink text-white">
        <div className="container-page grid grid-cols-1 gap-10 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
              Team Uniforms for Schools, Clubs &amp; Small Teams
            </p>
            <h1 className="mt-5 text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Custom Teamwear.
              <br />
              <span className="bg-volt px-2 text-ink">Made Easy.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65">
              Choose from 1,400+ ready-made styles and customize your team
              colors, logos, player names and numbers — built for teams
              starting with 10–20 players. Submit your team roster and receive
              a design mock-up and quotation before production.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/sports" className="btn-primary">
                Explore Teamwear
              </Link>
              <Link href="/inquiry" className="btn-ghost">
                Build Your Team Order
              </Link>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  Ready styles
                </dt>
                <dd className="mt-1 text-xl font-black">1,400+</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  Sports
                </dt>
                <dd className="mt-1 text-xl font-black">{sportCount}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  Low MOQ
                </dt>
                <dd className="mt-1 text-xl font-black">From 10 pcs</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  Lead time
                </dt>
                <dd className="mt-1 text-xl font-black">From 15 days</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/10" />
            <div className="relative overflow-hidden rounded-3xl bg-[#13221A]">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt="Custom team uniforms"
                  className="h-[320px] w-full object-contain p-6 sm:h-[420px]"
                />
              ) : null}
            </div>
            <div className="absolute -bottom-5 left-5 rounded-full bg-volt px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink shadow-lg">
              Design mock-up before production
            </div>
          </div>
        </div>
      </section>

      {/* 02 · SHOP BY SPORT */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Shop by sport</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Choose your sport
            </h2>
          </div>
          <Link
            href="/sports"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            View all sports →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* 02b · WHO WE SERVE */}
      <section className="container-page pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Who we serve</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Teamwear for every organization
            </h2>
          </div>
          <Link
            href="/teamwear-for"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            See all audiences →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {AUDIENCE_ENTRIES.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="rounded-2xl border border-clay bg-white px-4 py-6 text-center text-sm font-bold uppercase tracking-wide text-ink/80 transition hover:border-ink hover:text-ink"
            >
              {entry.label}
            </Link>
          ))}
        </div>
      </section>

      {/* 03 · FEATURED PRODUCTS */}
      <section className="container-page pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Featured products</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Explore our teamwear
            </h2>
          </div>
          <Link
            href="/sports"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            Browse everything →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {getTypeNav().filter((type) => type.count > 0).map((type) => (
            <Link
              key={type.slug}
              href={`/${type.slug}`}
              className="rounded-full border border-clay bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-ink"
            >
              {type.name}
            </Link>
          ))}
        </div>
      </section>

      {/* 04 · HOW CUSTOMIZATION WORKS */}
      <section className="bg-bone py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">How customization works</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Your teamwear, made easy
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-clay bg-white p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-volt">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-sm font-bold uppercase tracking-wide">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 · CUSTOMIZATION OPTIONS */}
      <section className="container-page py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="eyebrow">Customization options</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Make it your team&apos;s own
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink/70">
              Every style in the catalogue is produced to your identity — from
              team colors to sponsor graphics, applied by our in-house print
              team.
            </p>
            <Link href="/contact" className="btn-dark mt-8">
              Talk to us about your design
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {OPTIONS.map((option) => (
              <div
                key={option}
                className="rounded-2xl border border-clay bg-white px-4 py-6 text-center text-sm font-semibold text-ink/80"
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · TEAM SOLUTIONS */}
      <section className="bg-ink py-16 text-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
              Team solutions
            </p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Made for every kind of team
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
              >
                <h3 className="text-sm font-bold uppercase tracking-wide text-volt">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {item.text}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · TEAM ORDER SUPPORT */}
      <section className="bg-volt">
        <div className="container-page grid grid-cols-1 gap-8 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/80">
              Team order support
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
              Ordering for your whole team?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-ink/70">
              Different players. Different sizes. Different numbers. One
              coordinated team order. Make team ordering simple with our roster
              and size-list support.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Link href="/inquiry" className="btn-dark">
              Build your team inquiry
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/80">
              Size breakdown per player · mixed youth & adult
            </p>
          </div>
        </div>
      </section>

      {/* 08 · CUSTOMER STORIES — skipped in phase 1: no real cases yet, do not invent reviews */}

      {/* 09 · FAQ */}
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
      <section className="container-page py-16">
        <div className="max-w-2xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-8 space-y-3">
          {FAQS.map((item) => (            <details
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
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.16em]">
          <Link
            href="/resources"
            className="text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            Buying guides & resources →
          </Link>
          <Link
            href="/customization"
            className="text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            Customization options →
          </Link>
          <Link
            href="/sportswear"
            className="text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            Jackets, hoodies & casual sportswear →
          </Link>
        </div>
      </section>

      {/* 10 · FINAL CTA */}
      <section className="container-page pb-16">
        <div className="rounded-3xl bg-ink px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Start your team order
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
            Ready to outfit your team?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/65">
            Tell us about your team and let us help you create your custom
            teamwear — a design mock-up and quote come back before anything is
            produced.
          </p>
          <Link href="/inquiry" className="btn-primary mt-8">
            Start Your Team Order
          </Link>
        </div>
      </section>
    </>
  );
}
