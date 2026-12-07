import Link from "next/link";

type Props = {
  slug: string;
  name: string;
  count: number;
  cover: string;
};

export default function CategoryCard({ slug, name, count, cover }: Props) {
  return (
    <Link
      href={`/${slug}`}
      className="group block overflow-hidden rounded-2xl bg-ink text-white"
    >
      <div className="relative aspect-square overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-volt">
            {count} {count === 1 ? "style" : "styles"}
          </p>
          <h3 className="mt-1 text-xl font-black uppercase tracking-tight">
            {name}
          </h3>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/70 transition group-hover:text-volt">
            Explore <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
