import Link from "next/link";
import { SITE } from "@/lib/site";
import { getSportNav, getTypeNav } from "@/lib/data";
import { audiences } from "@/lib/audiences";

export default function Footer() {
  const sportLinks = getSportNav().filter((sport) => sport.count > 0);
  const typeLinks = getTypeNav().filter((type) => type.count > 0);
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="OEMTeamwears"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="text-sm font-black uppercase tracking-[0.18em]">
              {SITE.name}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
            {SITE.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Sports
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {sportLinks.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/${category.slug}`}
                  className="transition hover:text-volt"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sports" className="transition hover:text-volt">
                All sports →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Teamwear
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {typeLinks.map((type) => (
              <li key={type.slug}>
                <Link
                  href={`/${type.slug}`}
                  className="transition hover:text-volt"
                >
                  {type.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/customization" className="transition hover:text-volt">
                Customization
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Who we serve
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {audiences.slice(0, 6).map((audience) => (
              <li key={audience.slug}>
                <Link
                  href={`/teamwear-for/${audience.slug}`}
                  className="transition hover:text-volt"
                >
                  {audience.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/teamwear-for"
                className="transition hover:text-volt"
              >
                All customer types →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Company
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/about" className="transition hover:text-volt">
                About us
              </Link>
            </li>
            <li>
              <Link href="/resources" className="transition hover:text-volt">
                Buying guides
              </Link>
            </li>
            <li>
              <Link href="/faq" className="transition hover:text-volt">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/how-to-order" className="transition hover:text-volt">
                How to order
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-volt">
                Contact
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Start a team order
          </p>
          <Link
            href="/inquiry"
            className="mt-3 inline-block text-sm font-semibold text-volt"
          >
            Request a quote →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 pb-32 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p>
            © {new Date().getFullYear()} {SITE.name} · Operated by{" "}
            {SITE.operator} · Phone / WhatsApp / WeChat:{" "}
            <a href={SITE.phoneHref} className="transition hover:text-volt">
              {SITE.phone}
            </a>
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
