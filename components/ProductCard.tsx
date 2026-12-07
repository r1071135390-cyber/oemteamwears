import Link from "next/link";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-clay bg-white transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(12,15,13,0.45)]"
    >
      <div className="relative aspect-square overflow-hidden bg-[#FAF9F6]">
        <img
          src={product.image}
          alt={product.nameEn}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-clay/70 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          {product.categoryName}
        </p>
        <h3 className="text-sm font-semibold leading-5 text-ink">
          {product.nameEn}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xs text-muted">View details</span>
          <span className="text-base leading-none text-ink transition group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
