"use client";

import { useState } from "react";

export default function ProductGallery({
  colorways,
  alts,
  sizes,
}: {
  colorways: string[];
  /** One descriptive alt per colorway, same order as `colorways`. */
  alts: string[];
  /** Image path to pixel [width, height]; see scripts/write-image-sizes.mjs. */
  sizes: Record<string, number[]>;
}) {
  const [active, setActive] = useState(colorways[0] ?? "");
  const activeAlt = alts[colorways.indexOf(active)] ?? alts[0] ?? "";
  // The box takes the image's own proportions, so the picture fills it without
  // letterboxing and the space is reserved before the image loads. Very tall
  // or very wide shots are kept inside [0.75, 1.4] so the box stays a usable size.
  const [width = 1, height = 1] = sizes[active] ?? [1, 1];
  const ratio = Math.min(1.4, Math.max(0.75, width / height));

  return (
    <div className="min-w-0">
      <div
        className="relative mx-auto aspect-auto overflow-hidden rounded-3xl border border-clay bg-white"
        style={{ width: `min(100%, ${Math.round(620 * ratio)}px)`, aspectRatio: ratio }}
      >
        <img
          src={active}
          alt={activeAlt}
          className="h-full w-full object-contain p-6"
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
          <div className="mt-2 flex flex-wrap gap-3">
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
