"use client";

import { useState } from "react";

export default function ProductGallery({
  colorways,
  alts,
}: {
  colorways: string[];
  /** One descriptive alt per colorway, same order as `colorways`. */
  alts: string[];
}) {
  const [active, setActive] = useState(colorways[0] ?? "");
  const activeAlt = alts[colorways.indexOf(active)] ?? alts[0] ?? "";

  return (
    <div className="min-w-0">
      {/* aspect-square reserves the image box before it loads (no layout shift). */}
      <div className="relative aspect-square max-h-[620px] overflow-hidden rounded-3xl border border-clay bg-white">
        <img
          src={active}
          alt={activeAlt}
          className="absolute inset-0 h-full w-full object-contain p-6"
        />
        <span className="absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-volt">
          Customizable
        </span>
      </div>

      {colorways.length > 1 ? (
        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Colors / styles — {colorways.length} options
          </p>
          <div className="mt-2 flex min-w-0 gap-3 overflow-x-auto pb-1">
            {colorways.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(src)}
                aria-label={`View color option ${colorways.indexOf(src) + 1} of ${colorways.length}`}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${
                  src === active ? "border-ink" : "border-clay hover:border-ink/40"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-contain p-1"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
