import Link from "next/link";
import InquiryNavLink from "./InquiryNavLink";
import { SITE } from "@/lib/site";
import { getSportNav, getTypeNav } from "@/lib/data";
import { audiences } from "@/lib/audiences";

export default function Header() {
  const sportLinks = getSportNav().filter((sport) => sport.count > 0);
  const typeLinks = getTypeNav().filter((type) => type.count > 0);

  return (
    <header className="sticky top-0 z-[60] border-b border-clay/80 bg-bone/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="OEMTeamwears"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="text-sm font-black uppercase tracking-[0.18em]">
            {SITE.shortName}
            <span className="ml-2 hidden font-semibold tracking-[0.14em] text-muted sm:inline">
              Teamwears
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <div className="group relative">
            <Link
              href="/sports"
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition group-hover:text-ink"
            >
              Shop by Sport <span aria-hidden>▾</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="mt-3 rounded-2xl border border-clay bg-white p-6 shadow-[0_24px_60px_-30px_rgba(12,15,13,0.45)]">
                <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                  {sportLinks.map((sport) => (
                    <Link
                      key={sport.slug}
                      href={`/${sport.slug}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                    >
                      {sport.name}
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {sport.count}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/sports"
                  className="mt-4 block border-t border-clay pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 transition hover:text-ink"
                >
                  View all sports →
                </Link>
              </div>
            </div>
          </div>

          <div className="group relative">
            <Link
              href="/products"
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition group-hover:text-ink"
            >
              Teamwear <span aria-hidden>▾</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="mt-3 rounded-2xl border border-clay bg-white p-6 shadow-[0_24px_60px_-30px_rgba(12,15,13,0.45)]">
                {typeLinks.map((type) => (
                  <Link
                    key={type.slug}
                    href={`/${type.slug}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                  >
                    {type.name}
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {type.count}
                    </span>
                  </Link>
                ))}
                <Link
                  href="/products"
                  className="mt-4 block border-t border-clay pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 transition hover:text-ink"
                >
                  View all teamwear →
                </Link>
              </div>
            </div>
          </div>

          <div className="group relative">
            <Link
              href="/teamwear-for"
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition group-hover:text-ink"
            >
              Who We Serve <span aria-hidden>▾</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="mt-3 rounded-2xl border border-clay bg-white p-6 shadow-[0_24px_60px_-30px_rgba(12,15,13,0.45)]">
                {audiences.map((audience) => (
                  <Link
                    key={audience.slug}
                    href={`/teamwear-for/${audience.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                  >
                    {audience.name}
                  </Link>
                ))}
                <Link
                  href="/teamwear-for"
                  className="mt-4 block border-t border-clay pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 transition hover:text-ink"
                >
                  View all customer types →
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/customization"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-ink"
          >
            Customization
          </Link>
          <Link
            href="/about"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-ink"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-ink"
          >
            Contact
          </Link>
          <InquiryNavLink className="flex items-center text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:text-muted" />
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/inquiry"
            className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:text-muted md:inline-flex lg:hidden"
          >
            Inquiry list
          </Link>
          <Link href="/inquiry" className="btn-primary px-5 py-2.5 text-xs">
            Request a Quote
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-ink/15 [&::-webkit-details-marker]:hidden">
              <span className="text-sm font-bold">≡</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-3 max-h-[calc(100dvh-5.5rem)] w-72 overflow-y-auto overscroll-contain rounded-2xl border border-clay bg-white p-4 shadow-[0_24px_60px_-30px_rgba(12,15,13,0.45)]">
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Shop by sport
              </p>
              {sportLinks.map((sport) => (
                <Link
                  key={sport.slug}
                  href={`/${sport.slug}`}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                >
                  {sport.name}
                  <span className="text-[10px] text-muted">{sport.count}</span>
                </Link>
              ))}
              <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Teamwear
              </p>
              {typeLinks.map((type) => (
                <Link
                  key={type.slug}
                  href={`/${type.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                >
                  {type.name}
                </Link>
              ))}
              <Link
                href="/products"
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
              >
                All teamwear
              </Link>
              <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Who we serve
              </p>
              {audiences.map((audience) => (
                <Link
                  key={audience.slug}
                  href={`/teamwear-for/${audience.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone hover:text-ink"
                >
                  {audience.name}
                </Link>
              ))}
              <Link
                href="/teamwear-for"
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
              >
                All customer types
              </Link>
              <div className="mt-2 border-t border-clay pt-2">
                <Link
                  href="/customization"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
                >
                  Customization
                </Link>
                <Link
                  href="/about"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
                >
                  About us
                </Link>
                <Link
                  href="/contact"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
                >
                  Contact
                </Link>
                <Link
                  href="/inquiry"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:bg-bone"
                >
                  Inquiry list
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
