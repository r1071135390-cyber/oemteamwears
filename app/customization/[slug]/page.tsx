import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  customizationBySlug,
  customizationOptions,
} from "@/lib/customization";
import { BreadcrumbJsonLd } from "@/components/listing";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return customizationOptions.map((option) => ({ slug: option.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const option = customizationBySlug.get(slug);
  if (!option) return { title: "Not found" };

  return {
    title: option.title,
    description: option.description,
    alternates: { canonical: `/customization/${slug}` },
  };
}

export default async function CustomizationPage({ params }: PageProps) {
  const { slug } = await params;
  const option = customizationBySlug.get(slug);
  if (!option) notFound();

  const others = customizationOptions.filter((item) => item.slug !== slug);

  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Customization", href: "/customization" },
          { name: option.name, href: `/customization/${slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: option.faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
      <section className="bg-ink py-12 text-white">
        <div className="container-page">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
            <Link href="/" className="transition hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <Link href="/customization" className="transition hover:text-volt">
              Customization
            </Link>
            <span>/</span>
            <span className="text-white/70">{option.name}</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {option.headline}
            </h1>
            <p className="mt-4 text-sm leading-6 text-white/60">
              {option.description}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 gap-10 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-5">
          {option.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="text-sm leading-7 text-ink/75"
            >
              {paragraph}
            </p>
          ))}

          <div className="rounded-2xl border border-clay bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              How it works
            </p>
            <ol className="mt-4 space-y-4">
              {option.process.map((step, index) => (
                <li key={step.step} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-volt">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{step.step}</p>
                    <p className="mt-1 text-sm leading-6 text-ink/70">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl bg-bone p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              What to send us
            </h2>
            <ul className="mt-4 space-y-3">
              {option.provide.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-ink/75"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {option.links ? (
            <ul className="space-y-2">
              {option.links.map((link) =>
                link.href.startsWith("/") ? (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-xl border border-clay bg-white px-4 py-3 text-center text-sm font-semibold underline-offset-4 transition hover:border-ink hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="block rounded-xl border border-clay bg-white px-4 py-3 text-center text-sm font-semibold underline-offset-4 transition hover:border-ink hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          ) : null}
          <Link href="/inquiry" className="btn-primary w-full text-center">
            Start your team inquiry
          </Link>
          <Link
            href="/contact"
            className="block text-center text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Have questions? Contact us first →
          </Link>
        </div>
      </section>

      <section className="bg-bone py-12">
        <div className="container-page">
          <p className="eyebrow">Use cases</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Typical use cases
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {option.examples.map((example) => (
              <div
                key={example}
                className="rounded-2xl border border-clay bg-white p-5 text-sm leading-6 text-ink/75"
              >
                {example}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <p className="eyebrow">By sport</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          {option.name.toLowerCase()} by sport
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {option.sportExamples.map((example) => (
            <Link
              key={example.href}
              href={example.href}
              className="rounded-2xl border border-clay bg-bone p-5 transition hover:border-ink"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide">
                {example.sport}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/70">{example.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-12">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Common questions
        </h2>
        <div className="mt-6 space-y-3">
          {option.faqs.map((item) => (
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
      </section>

      <section className="container-page pb-14">
        <p className="eyebrow">Continue</p>
        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Other customization options
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/customization/${item.slug}`}
              className="rounded-2xl border border-clay bg-white px-4 py-5 text-center text-sm font-bold uppercase tracking-wide text-ink/80 transition hover:border-ink hover:text-ink"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
