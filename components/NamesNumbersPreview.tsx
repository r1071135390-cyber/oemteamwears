"use client";

import { useState } from "react";

type Props = {
  /** Colorway image to render the overlay on. */
  image: string;
  name: string;
  number: string;
  /** CSS variable name from the font library, e.g. "--font-anton". */
  nameFont: string;
  numberFont: string;
  fillColor: string;
  /** Hex color or null for no outline. */
  outlineColor: string | null;
  /** Outline width in px (0-4). */
  outlineWidth: number;
};

function textStroke(color: string | null, width: number) {
  return color && width > 0
    ? { WebkitTextStroke: `${width}px ${color}` }
    : undefined;
}

export default function NamesNumbersPreview({
  image,
  name,
  number,
  nameFont,
  numberFont,
  fillColor,
  outlineColor,
  outlineWidth,
}: Props) {
  const [view, setView] = useState<"front" | "back">("front");

  const hasName = name.trim().length > 0;
  const hasNumber = number.trim().length > 0;
  const displayName = hasName ? name.trim() : "NAME";
  const displayNumber = hasNumber ? number.trim() : "00";

  // Font sizes use cqw (container query units) so the overlay scales
  // with the image width — no overflow on small screens.
  const nameStyle = {
    fontFamily: `var(${nameFont})`,
    color: fillColor,
    textShadow: "0 0 1px rgba(0,0,0,0.25)",
    ...textStroke(outlineColor, outlineWidth),
    opacity: hasName ? undefined : 0.45,
  } as const;

  const numberStyle = {
    fontFamily: `var(${numberFont})`,
    color: fillColor,
    textShadow: "0 0 1px rgba(0,0,0,0.25)",
    ...textStroke(outlineColor, outlineWidth),
    opacity: hasNumber ? undefined : 0.45,
  } as const;

  const toggleClass = (active: boolean) =>
    `rounded-full border px-4 py-1.5 transition ${
      active
        ? "border-ink bg-ink text-white"
        : "border-ink/20 hover:border-ink"
    }`;

  return (
    <div className="min-w-0">
      <div
        className="relative overflow-hidden rounded-3xl border border-clay bg-white"
        style={{ containerType: "inline-size" }}
      >
        <img
          src={image}
          alt="Names and numbers preview"
          className="h-full max-h-[520px] w-full object-contain p-6"
        />
        {view === "front" ? (
          <>
            <span
              className="absolute inset-x-0 text-center uppercase"
              style={{
                top: "27%",
                fontSize: "4.5cqw",
                letterSpacing: "0.08em",
                ...nameStyle,
              }}
            >
              {displayName}
            </span>
            <span
              className="absolute inset-x-0 text-center"
              style={{
                top: "33%",
                fontSize: "11cqw",
                lineHeight: 1.15,
                ...numberStyle,
              }}
            >
              {displayNumber}
            </span>
          </>
        ) : (
          <>
            <span
              className="absolute inset-x-0 text-center uppercase"
              style={{
                top: "12%",
                fontSize: "5cqw",
                letterSpacing: "0.08em",
                ...nameStyle,
              }}
            >
              {displayName}
            </span>
            <span
              className="absolute inset-x-0 text-center"
              style={{
                top: "18%",
                fontSize: "20cqw",
                lineHeight: 1.1,
                ...numberStyle,
              }}
            >
              {displayNumber}
            </span>
          </>
        )}
      </div>

      <div className="mt-3 flex gap-2 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setView("front")}
          aria-pressed={view === "front"}
          className={toggleClass(view === "front")}
        >
          Front
        </button>
        <button
          type="button"
          onClick={() => setView("back")}
          aria-pressed={view === "back"}
          className={toggleClass(view === "back")}
        >
          Back
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted">
        Preview only — final design mock-up sent before production.
      </p>
    </div>
  );
}
