import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">
        404
      </p>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-muted">
        The page you are looking for has moved or no longer exists. Browse the
        catalogue instead.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/sports" className="btn-dark">
          Browse sports
        </Link>
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition hover:border-ink"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
