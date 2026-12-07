"use client";

export default function PrintButton({ label }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition hover:border-ink"
    >
      {label ?? "Print"}
    </button>
  );
}
