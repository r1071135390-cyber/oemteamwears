"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { InquiryItem, InquiryStatus, Quote } from "@/lib/inquiry";
import { formatUSD } from "@/lib/inquiry";

type Props = {
  inquiryId: string;
  items: Pick<InquiryItem, "slug" | "id" | "nameEn">[];
  qtyBySlug: Record<string, number>;
  existing?: Quote;
  status: InquiryStatus;
};

type EditorLine = {
  slug: string;
  id: string;
  nameEn: string;
  qty: number;
  /** Empty string means "not entered yet". */
  unitPrice: string;
};

export default function QuoteEditor({
  inquiryId,
  items,
  qtyBySlug,
  existing,
  status,
}: Props) {
  const [lines, setLines] = useState<EditorLine[]>(() => {
    const priceBySlug = new Map(
      (existing?.lines ?? []).map((l) => [l.slug, l.unitPrice]),
    );
    return items.map((item) => ({
      slug: item.slug,
      id: item.id,
      nameEn: item.nameEn,
      qty: qtyBySlug[item.slug] ?? 0,
      unitPrice:
        priceBySlug.get(item.slug) !== undefined
          ? String(priceBySlug.get(item.slug))
          : "",
    }));
  });
  const [shipping, setShipping] = useState(
    existing?.shipping ? String(existing.shipping) : "0",
  );
  const [note, setNote] = useState(existing?.note ?? "");
  const [paymentTerms, setPaymentTerms] = useState(
    existing?.paymentTerms ?? "30% deposit, balance before shipment",
  );
  const [currentStatus, setCurrentStatus] = useState(status);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedRef, setSavedRef] = useState("");

  const subtotal = useMemo(
    () =>
      lines.reduce((sum, l) => {
        const price = Number(l.unitPrice);
        return Number.isFinite(price) && price > 0 ? sum + price * l.qty : sum;
      }, 0),
    [lines],
  );
  const shippingNum = Number(shipping) || 0;
  const total = subtotal + shippingNum;

  const ready =
    lines.length > 0 &&
    lines.every((l) => Number(l.unitPrice) > 0 && l.qty > 0);

  function setLinePrice(slug: string, value: string) {
    setLines((prev) =>
      prev.map((l) => (l.slug === slug ? { ...l, unitPrice: value } : l)),
    );
    setSavedRef("");
  }

  async function handleSave() {
    if (!ready || saving) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryId,
          lines: lines.map((l) => ({
            slug: l.slug,
            unitPrice: Number(l.unitPrice),
          })),
          shipping: shippingNum,
          note: note.trim() || undefined,
          paymentTerms: paymentTerms.trim() || undefined,
        }),
      });
      const data = (await res.json()) as { ref?: string; error?: string };
      if (!res.ok || !data.ref) {
        setError(data.error ?? "Failed to save quote.");
        return;
      }
      setSavedRef(data.ref);
      setCurrentStatus("quoted");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function markPaidOffline() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiryId, status: "paid" }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Failed to update status.");
        return;
      }
      setCurrentStatus("paid");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-clay bg-white p-6">
      <h2 className="text-sm font-black uppercase tracking-tight">
        {existing ? "Edit quote" : "Create quote"}
      </h2>
      <p className="mt-1 text-xs text-muted">
        Enter USD unit prices per style. Shipping can be added as a flat fee.
      </p>

      <div className="mt-5 space-y-3">
        {lines.map((line) => (
          <div
            key={line.slug}
            className="rounded-xl border border-clay bg-bone p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Style {line.id}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold">
                  {line.nameEn}
                </p>
                <p className="mt-0.5 text-xs text-ink/60">{line.qty} pcs</p>
              </div>
              <div className="w-28 shrink-0">
                <label className="sr-only" htmlFor={`price-${line.slug}`}>
                  Unit price
                </label>
                <input
                  id={`price-${line.slug}`}
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="USD"
                  value={line.unitPrice}
                  onChange={(e) => setLinePrice(line.slug, e.target.value)}
                  className="input text-right"
                />
              </div>
            </div>
            {Number(line.unitPrice) > 0 && line.qty > 0 ? (
              <p className="mt-2 text-right text-xs font-semibold text-ink/70">
                Line total: {formatUSD(Number(line.unitPrice) * line.qty)}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="shipping">
            Shipping (USD)
          </label>
          <input
            id="shipping"
            type="number"
            min={0}
            step="0.01"
            className="input mt-1"
            value={shipping}
            onChange={(e) => setShipping(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="terms">
            Payment terms
          </label>
          <input
            id="terms"
            className="input mt-1"
            value={paymentTerms}
            onChange={(e) => setPaymentTerms(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="label" htmlFor="quote-note">
          Quote note (shown on the PI)
        </label>
        <textarea
          id="quote-note"
          rows={2}
          className="input mt-1"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Lead time, validity, bank details…"
        />
      </div>

      <div className="mt-5 rounded-xl border border-clay p-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Subtotal</span>
          <span className="font-semibold">{formatUSD(subtotal)}</span>
        </div>
        <div className="mt-1 flex justify-between">
          <span className="text-muted">Shipping</span>
          <span className="font-semibold">{formatUSD(shippingNum)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-clay pt-2 text-base">
          <span className="font-bold">Total (USD)</span>
          <span className="font-black">{formatUSD(total)}</span>
        </div>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      {savedRef ? (
        <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          Quote saved.{" "}
          <Link
            href={`/quote/${savedRef}`}
            className="underline underline-offset-4"
          >
            Open quote / PI →
          </Link>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={!ready || saving}
          className="btn-dark flex-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saving ? "Saving…" : existing ? "Update quote" : "Save quote & PI"}
        </button>
        {currentStatus === "quoted" && existing ? (
          <button
            type="button"
            onClick={markPaidOffline}
            disabled={saving}
            className="flex-1 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition hover:border-ink disabled:opacity-40"
          >
            Mark paid (offline)
          </button>
        ) : null}
      </div>
    </div>
  );
}
