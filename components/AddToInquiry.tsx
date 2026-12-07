"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { InquiryItem, RosterEntry } from "@/lib/inquiry";
import { NAME_FONTS, NUMBER_FONTS, type NameFont } from "@/lib/fonts";
import NamesNumbersPreview from "./NamesNumbersPreview";
import { useInquiry } from "./InquiryProvider";

const ADULT_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];
const KIDS_SIZES = ["110", "120", "130", "140", "150", "160"];
const ROSTER_MAX = 30;

const FILL_COLORS = [
  "#FFFFFF",
  "#111111",
  "#D32F2F",
  "#1976D2",
  "#1A237E",
  "#2E7D32",
  "#C9A227",
  "#F57C00",
  "#6A1B9A",
  "#757575",
  "#4FC3F7",
  "#8E1E2C",
];

type Row = { size: string; qty: number; custom?: boolean };
type OutlineMode = "none" | "white" | "black" | "custom";

/** Group a font list by its primary tag for <optgroup> rendering. */
function groupFontsByTag(fonts: NameFont[]): [string, NameFont[]][] {
  const groups = new Map<string, NameFont[]>();
  for (const font of fonts) {
    const tag = font.tags[0] ?? "Other";
    const list = groups.get(tag);
    if (list) list.push(font);
    else groups.set(tag, [font]);
  }
  return [...groups.entries()];
}

function SectionToggle({
  label,
  hint,
  on,
  onToggle,
}: {
  label: string;
  hint: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      className="flex w-full items-center justify-between gap-3 rounded-xl border border-clay bg-bone px-4 py-3 text-left transition hover:border-ink/40"
    >
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="mt-0.5 block text-[11px] leading-5 text-muted">
          {hint}
        </span>
      </span>
      <span
        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
          on ? "bg-ink" : "bg-ink/20"
        }`}
      >
        <span
          className={`h-5 w-5 rounded-full bg-white shadow transition ${
            on ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

type Props = {
  slug: string;
  id: string;
  styleCode?: string;
  nameEn: string;
  image: string;
  categorySlug: string;
  categoryName: string;
  colorways?: string[];
};

export default function AddToInquiry({
  slug,
  id,
  styleCode,
  nameEn,
  image,
  categorySlug,
  categoryName,
  colorways,
}: Props) {
  const { addItem } = useInquiry();
  const [rows, setRows] = useState<Row[]>(
    ADULT_SIZES.map((size) => ({ size, qty: 0 })),
  );
  const [colors, setColors] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  // Player names & numbers personalization (optional).
  const [personalizeEnabled, setPersonalizeEnabled] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [playerNumber, setPlayerNumber] = useState("");
  const [nameFontId, setNameFontId] = useState(NAME_FONTS[0].id);
  const [numberFontId, setNumberFontId] = useState(NUMBER_FONTS[0].id);
  const [fillColor, setFillColor] = useState("#FFFFFF");
  const [outlineMode, setOutlineMode] = useState<OutlineMode>("none");
  const [customOutline, setCustomOutline] = useState("#111111");
  const [outlineWidth, setOutlineWidth] = useState(2);

  // Structured team roster (optional).
  const [rosterEnabled, setRosterEnabled] = useState(false);
  const [roster, setRoster] = useState<RosterEntry[]>([]);

  const outlineColor =
    outlineMode === "white"
      ? "#FFFFFF"
      : outlineMode === "black"
        ? "#111111"
        : outlineMode === "custom"
          ? customOutline
          : null;

  // Preview shows the latest selected colorway, falling back to the
  // product's main image.
  const previewImage = colors.length ? colors[colors.length - 1] : image;

  function toggleColor(src: string) {
    setColors((prev) =>
      prev.includes(src) ? prev.filter((c) => c !== src) : [...prev, src],
    );
    setAdded(false);
  }

  // Roster rows drive per-size quantities once at least one named
  // player exists — manual quantity inputs are disabled to avoid
  // conflicting totals.
  const rosterSizeCounts = useMemo(() => {
    if (!rosterEnabled) return [];
    const counts = new Map<string, number>();
    for (const player of roster) {
      if (!player.name.trim()) continue;
      counts.set(player.size, (counts.get(player.size) ?? 0) + 1);
    }
    return [...counts.entries()].map(([size, qty]) => ({ size, qty }));
  }, [rosterEnabled, roster]);

  const rosterActive = rosterEnabled && rosterSizeCounts.length > 0;

  const totalQty = useMemo(
    () =>
      (rosterActive ? rosterSizeCounts : rows).reduce(
        (sum, r) => sum + (r.qty > 0 ? r.qty : 0),
        0,
      ),
    [rows, rosterActive, rosterSizeCounts],
  );

  function setRowQty(index: number, qty: number) {
    setRows((prev) =>
      prev.map((r, i) => (i === index ? { ...r, qty: Math.max(0, qty) } : r)),
    );
    setAdded(false);
  }

  function setRowSize(index: number, size: string) {
    setRows((prev) =>
      prev.map((r, i) => (i === index ? { ...r, size } : r)),
    );
    setAdded(false);
  }

  function removeRow(index: number) {
    setRows((prev) => prev.filter((_, i) => i !== index));
    setAdded(false);
  }

  function addPreset(sizes: string[]) {
    setRows((prev) => {
      const next = [...prev];
      for (const size of sizes) {
        if (!next.some((r) => r.size === size)) {
          next.push({ size, qty: 0 });
        }
      }
      return next;
    });
    setAdded(false);
  }

  function addSizeRow() {
    setRows((prev) => [...prev, { size: "", qty: 1, custom: true }]);
    setAdded(false);
  }

  function addRosterRow() {
    setRoster((prev) =>
      prev.length >= ROSTER_MAX
        ? prev
        : [...prev, { name: "", number: "", size: "M" }],
    );
    setAdded(false);
  }

  function updateRosterRow(index: number, patch: Partial<RosterEntry>) {
    setRoster((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...patch } : p)),
    );
    setAdded(false);
  }

  function removeRosterRow(index: number) {
    setRoster((prev) => prev.filter((_, i) => i !== index));
    setAdded(false);
  }

  function handleAdd() {
    const sizes = (rosterActive ? rosterSizeCounts : rows)
      .filter((r) => r.size.trim() && r.qty > 0)
      .map((r) => ({ size: r.size.trim(), qty: r.qty }));
    if (sizes.length === 0) return;

    const rosterOut = roster
      .map((p) => ({ name: p.name.trim(), number: p.number.trim(), size: p.size }))
      .filter((p) => p.name.length > 0);

    addItem({
      slug,
      id,
      styleCode,
      nameEn,
      image,
      categorySlug,
      categoryName,
      sizes,
      colors: colors.length ? colors : undefined,
      note: note.trim() || undefined,
      // Switches off → the fields stay out of the payload entirely.
      ...(personalizeEnabled
        ? {
            personalization: {
              name: playerName.trim() || undefined,
              number: playerNumber.trim() || undefined,
              nameFont: nameFontId,
              numberFont: numberFontId,
              fillColor,
              outlineColor,
              outlineWidth: outlineMode === "none" ? undefined : outlineWidth,
            },
          }
        : {}),
      ...(rosterEnabled && rosterOut.length ? { roster: rosterOut } : {}),
    });
    setAdded(true);
  }

  const pillButtonClass =
    "rounded-full border border-ink/20 px-4 py-1.5 transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="rounded-2xl border border-clay bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        Build your inquiry
      </p>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        Enter quantities per size — mixed-size team orders are welcome. We will
        reply with unit pricing and a proforma invoice.
      </p>

      <div className="mt-5 space-y-2">
        {rows.map((row, index) => (
          <div key={index} className="flex items-center gap-2">
            {row.custom ? (
              <input
                type="text"
                placeholder="Size"
                value={row.size}
                onChange={(e) => setRowSize(index, e.target.value)}
                className="input w-24"
                aria-label="Custom size"
              />
            ) : (
              <span className="w-24 rounded-xl border border-clay bg-bone px-4 py-2.5 text-center text-sm font-semibold">
                {row.size}
              </span>
            )}
            <input
              type="number"
              min={0}
              value={row.qty}
              onChange={(e) => setRowQty(index, Number(e.target.value))}
              className="input flex-1"
              disabled={rosterActive}
              aria-label={`Quantity for size ${row.size || "custom"}`}
            />
            {row.custom ? (
              <button
                type="button"
                onClick={() => removeRow(index)}
                className="px-2 text-lg text-muted transition hover:text-ink"
                aria-label="Remove size row"
              >
                ×
              </button>
            ) : null}
          </div>
        ))}
      </div>

      {rosterActive ? (
        <p className="mt-3 rounded-xl bg-volt/25 px-4 py-2.5 text-xs font-semibold">
          Quantities follow your roster ({rosterSizeCounts.reduce((sum, r) => sum + r.qty, 0)} pcs):{" "}
          {rosterSizeCounts.map((r) => `${r.size} × ${r.qty}`).join(", ")}
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => addPreset(KIDS_SIZES)}
            className={pillButtonClass}
          >
            + Kids sizes
          </button>
          <button
            type="button"
            onClick={addSizeRow}
            className={pillButtonClass}
          >
            + Custom size
          </button>
        </div>
      )}

      {colorways && colorways.length > 1 ? (
        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Colors — select all that apply
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {colorways.map((src) => {
              const sel = colors.includes(src);
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => toggleColor(src)}
                  aria-pressed={sel}
                  aria-label="Select this color"
                  className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 bg-white transition ${
                    sel ? "border-ink ring-2 ring-ink/30" : "border-clay hover:border-ink/40"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-contain p-1"
                  />
                  {sel ? (
                    <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                      ✓
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-muted">
            Selected colors are attached to your inquiry item.
          </p>
        </div>
      ) : null}

      {/* Player names & numbers — optional personalization */}
      <div className="mt-5">
        <SectionToggle
          label="Player names & numbers"
          hint="Optional — pick fonts and colors for one sample name/number."
          on={personalizeEnabled}
          onToggle={() => setPersonalizeEnabled((v) => !v)}
        />

        {personalizeEnabled ? (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="label">Player name</span>
                <input
                  type="text"
                  value={playerName}
                  maxLength={15}
                  placeholder="e.g. SMITH"
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="input mt-1"
                />
              </label>
              <label className="block">
                <span className="label">Player number</span>
                <input
                  type="text"
                  value={playerNumber}
                  maxLength={2}
                  placeholder="e.g. 10"
                  inputMode="numeric"
                  onChange={(e) => setPlayerNumber(e.target.value)}
                  className="input mt-1"
                />
              </label>
              <label className="block">
                <span className="label">Name font</span>
                <select
                  value={nameFontId}
                  onChange={(e) => setNameFontId(e.target.value)}
                  className="input mt-1"
                  aria-label="Name font"
                >
                  {groupFontsByTag(NAME_FONTS).map(([tag, fonts]) => (
                    <optgroup key={tag} label={tag}>
                      {fonts.map((font) => (
                        <option key={font.id} value={font.id}>
                          {font.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="label">Number font</span>
                <select
                  value={numberFontId}
                  onChange={(e) => setNumberFontId(e.target.value)}
                  className="input mt-1"
                  aria-label="Number font"
                >
                  {groupFontsByTag(NUMBER_FONTS).map(([tag, fonts]) => (
                    <optgroup key={tag} label={tag}>
                      {fonts.map((font) => (
                        <option key={font.id} value={font.id}>
                          {font.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <span className="label">Fill color</span>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                {FILL_COLORS.map((c) => {
                  const sel = fillColor.toLowerCase() === c.toLowerCase();
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFillColor(c)}
                      aria-pressed={sel}
                      aria-label={`Fill color ${c}`}
                      className={`h-7 w-7 rounded-full border transition ${
                        sel
                          ? "border-ink ring-2 ring-ink/30"
                          : "border-clay hover:border-ink/40"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  );
                })}
                <input
                  type="color"
                  value={fillColor}
                  onChange={(e) => setFillColor(e.target.value)}
                  aria-label="Custom fill color"
                  className="h-7 w-9 cursor-pointer rounded-md border border-clay bg-white p-0.5"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <label className="block">
                <span className="label">Outline</span>
                <select
                  value={outlineMode}
                  onChange={(e) => setOutlineMode(e.target.value as OutlineMode)}
                  className="input mt-1 w-36"
                  aria-label="Outline color"
                >
                  <option value="none">None</option>
                  <option value="white">White</option>
                  <option value="black">Black</option>
                  <option value="custom">Custom</option>
                </select>
              </label>
              {outlineMode === "custom" ? (
                <input
                  type="color"
                  value={customOutline}
                  onChange={(e) => setCustomOutline(e.target.value)}
                  aria-label="Custom outline color"
                  className="h-11 w-12 cursor-pointer rounded-md border border-clay bg-white p-1"
                />
              ) : null}
              {outlineMode !== "none" ? (
                <label className="block">
                  <span className="label">Width</span>
                  <select
                    value={outlineWidth}
                    onChange={(e) => setOutlineWidth(Number(e.target.value))}
                    className="input mt-1 w-24"
                    aria-label="Outline width"
                  >
                    {[0, 1, 2, 3, 4].map((w) => (
                      <option key={w} value={w}>
                        {w}px
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>

            <NamesNumbersPreview
              image={previewImage}
              name={playerName}
              number={playerNumber}
              nameFont={NAME_FONTS.find((f) => f.id === nameFontId)?.cssVar ?? NAME_FONTS[0].cssVar}
              numberFont={NUMBER_FONTS.find((f) => f.id === numberFontId)?.cssVar ?? NUMBER_FONTS[0].cssVar}
              fillColor={fillColor}
              outlineColor={outlineColor}
              outlineWidth={outlineMode === "none" ? 0 : outlineWidth}
            />
          </div>
        ) : null}
      </div>

      {/* Structured team roster — optional */}
      <div className="mt-4">
        <SectionToggle
          label="Team roster"
          hint="List every player with name, number and size."
          on={rosterEnabled}
          onToggle={() => setRosterEnabled((v) => !v)}
        />

        {rosterEnabled ? (
          <div className="mt-4">
            <p className="text-[11px] leading-5 text-muted">
              Enter your roster here or upload an Excel/CSV file below —
              we&apos;ll format it for you.
            </p>
            <div className="mt-3 space-y-2">
              {roster.map((player, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={player.name}
                    maxLength={20}
                    placeholder="Name"
                    onChange={(e) => updateRosterRow(index, { name: e.target.value })}
                    className="input min-w-0 flex-1"
                    aria-label={`Player ${index + 1} name`}
                  />
                  <input
                    type="text"
                    value={player.number}
                    maxLength={2}
                    placeholder="#"
                    onChange={(e) => updateRosterRow(index, { number: e.target.value })}
                    className="input w-14"
                    aria-label={`Player ${index + 1} number`}
                  />
                  <select
                    value={player.size}
                    onChange={(e) => updateRosterRow(index, { size: e.target.value })}
                    className="input w-24"
                    aria-label={`Player ${index + 1} size`}
                  >
                    {ADULT_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeRosterRow(index)}
                    className="px-2 text-lg text-muted transition hover:text-ink"
                    aria-label="Remove player"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={addRosterRow}
                disabled={roster.length >= ROSTER_MAX}
                className={pillButtonClass}
              >
                + Add player
              </button>
              <span className="text-xs text-muted">
                {roster.length}/{ROSTER_MAX} players
              </span>
            </div>
            <a
              href="/templates/team-roster-template.csv"
              download
              className="mt-3 inline-block text-xs font-semibold underline underline-offset-4"
            >
              Download roster template (CSV)
            </a>
          </div>
        ) : null}
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Optional notes: colors, logos, deadline, destination…"
        rows={3}
        className="input mt-4"
      />

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Total: <span className="font-bold text-ink">{totalQty}</span> pcs
        </p>
        <button
          type="button"
          onClick={handleAdd}
          disabled={totalQty === 0}
          className="btn-dark px-6 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Add to inquiry
        </button>
      </div>

      {added ? (
        <p className="mt-4 rounded-xl bg-volt/25 px-4 py-3 text-sm font-semibold">
          Added to your inquiry list.{" "}
          <Link href="/inquiry" className="underline underline-offset-4">
            View list &amp; submit
          </Link>
        </p>
      ) : null}
    </div>
  );
}
