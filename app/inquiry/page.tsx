"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useInquiry } from "@/components/InquiryProvider";
import { itemQty, type InquiryContact, type InquiryUpload } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
/** Shown when the inquiry cannot be submitted, so the lead has another way to reach sales. */
const fallbackMessage = `Your inquiry could not be sent. Please try again, or email us at ${SITE.email}.`;
const UPLOAD_ACCEPT = ".csv,.xlsx,.xls,.pdf,.png,.jpg,.jpeg,.webp";

function formatBytes(size: number): string {
  return size >= 1024 * 1024
    ? `${(size / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(size / 1024))} KB`;
}

export default function InquiryPage() {
  const { items, hydrated, updateSizes, removeColor, removeItem, clear, totalQty } =
    useInquiry();

  const [contact, setContact] = useState<InquiryContact>({
    name: "",
    email: "",
    company: "",
    country: "",
    phone: "",
    notes: "",
    sport: "",
    postalCode: "",
    targetDate: "",
  });
  const [totalPlayers, setTotalPlayers] = useState("");
  const [uploads, setUploads] = useState<InquiryUpload[]>([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");
  // Spam trap: stays empty for real visitors, gets filled by simple bots.
  const [website, setWebsite] = useState("");

  const valid = useMemo(
    () =>
      contact.name.trim().length > 0 &&
      /.+@.+\..+/.test(contact.email) &&
      contact.country.trim().length > 0 &&
      items.length > 0 &&
      totalQty > 0,
    [contact, items, totalQty],
  );

  function setQty(slug: string, size: string, qty: number) {
    const item = items.find((it) => it.slug === slug);
    if (!item) return;
    updateSizes(
      slug,
      item.sizes.map((s) =>
        s.size === size ? { ...s, qty: Math.max(0, qty) } : s,
      ),
    );
  }

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setUploadError("");
    const files = Array.from(fileList).slice(0, 10 - uploads.length);
    for (const file of files) {
      if (file.size > MAX_UPLOAD_BYTES) {
        setUploadError(`${file.name} is larger than 5 MB.`);
        continue;
      }
      setUploadingCount((n) => n + 1);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/uploads", {
          method: "POST",
          body: fd,
        });
        const data = (await res.json()) as Partial<InquiryUpload> & {
          error?: string;
        };
        if (!res.ok || !data.path) {
          setUploadError(data.error ?? "Upload failed. Please try again.");
        } else {
          setUploads((prev) => [
            ...prev,
            { name: data.name!, path: data.path!, size: data.size ?? file.size },
          ]);
        }
      } catch {
        setUploadError("Upload failed. Please try again.");
      } finally {
        setUploadingCount((n) => n - 1);
      }
    }
  }

  async function handleSubmit() {
    if (!valid || submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website,
          contact: {
            name: contact.name.trim(),
            email: contact.email.trim(),
            company: contact.company?.trim() || undefined,
            country: contact.country.trim(),
            phone: contact.phone?.trim() || undefined,
            notes: contact.notes?.trim() || undefined,
            postalCode: contact.postalCode?.trim() || undefined,
            targetDate: contact.targetDate?.trim() || undefined,
            sport: contact.sport?.trim() || undefined,
            totalPlayers: totalPlayers ? Number(totalPlayers) : undefined,
          },
          uploads,
          items: items.map((it) => ({
            ...it,
            sizes: it.sizes.filter((s) => s.qty > 0),
          })),
        }),
      });
      // Error pages (e.g. from the CDN) are not JSON, so never let parsing hide the failure.
      const data = (await res.json().catch(() => ({}))) as {
        ref?: string;
        error?: string;
      };
      if (!res.ok || !data.ref) {
        setError(data.error ?? fallbackMessage);
        return;
      }
      setSubmittedRef(data.ref);
      clear();
    } catch {
      setError(fallbackMessage);
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <section className="container-page py-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-clay bg-white p-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Inquiry received
          </p>
          <h1 className="mt-4 text-3xl font-black uppercase tracking-tight">
            Thank you
          </h1>
          <p className="mt-4 text-sm leading-6 text-ink/70">
            Your reference number:
          </p>
          <p className="mt-2 rounded-xl bg-volt/25 px-4 py-3 font-mono text-lg font-bold">
            {submittedRef}
          </p>
          <p className="mt-6 text-sm leading-6 text-ink/70">
            We are preparing unit pricing for your team order. We usually reply
            within one working day with a proforma invoice and a payment
            link.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/sports" className="btn-dark px-6">
              Continue browsing
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-ink py-14 text-white">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-volt">
            Inquiry list
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Request a quote
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
            Review your items and size breakdown, then leave your contact
            details. No payment is required until you approve our proforma
            invoice.
          </p>
        </div>
      </section>

      <section className="container-page py-12">
        {!hydrated ? null : items.length === 0 ? (
          <div className="rounded-3xl border border-clay bg-white p-12 text-center">
            <h2 className="text-xl font-black uppercase tracking-tight">
              Your inquiry list is empty
            </h2>
            <p className="mt-3 text-sm text-ink/60">
              Browse the catalog and add products with your size breakdown.
            </p>
            <Link href="/sports" className="btn-dark mt-6 inline-flex">
              Browse sports
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.slug}
                  className="flex gap-4 rounded-2xl border border-clay bg-white p-4"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FAF9F6]">
                    <img
                      src={item.image}
                      alt={item.nameEn}
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                          {item.categoryName} · Style {item.styleCode ?? item.id}
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          className="mt-1 block text-sm font-semibold leading-5 hover:underline"
                        >
                          {item.nameEn}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="text-xs font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.sizes.map((s) => (
                        <label
                          key={s.size}
                          className="flex items-center gap-1 rounded-lg border border-clay bg-bone px-2 py-1 text-xs"
                        >
                          <span className="font-semibold">{s.size}</span>
                          <input
                            type="number"
                            min={0}
                            value={s.qty}
                            onChange={(e) =>
                              setQty(item.slug, s.size, Number(e.target.value))
                            }
                            className="w-12 rounded border border-clay bg-white px-1.5 py-0.5 text-xs outline-none focus:border-ink"
                            aria-label={`Qty ${s.size}`}
                          />
                        </label>
                      ))}
                    </div>

                    {(item.colors ?? []).length > 0 ? (
                      <div className="mt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                          Colors
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                          {(item.colors ?? []).map((c) => (
                            <span
                              key={c}
                              className="relative h-14 w-14 overflow-hidden rounded-lg border border-clay bg-white"
                            >
                              <img
                                src={c}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-contain p-0.5"
                              />
                              <button
                                type="button"
                                onClick={() => removeColor(item.slug, c)}
                                aria-label="Remove this color"
                                className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-bl bg-ink/80 text-[10px] font-bold text-white transition hover:bg-ink"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {item.note ? (
                      <p className="mt-2 text-xs text-muted">Note: {item.note}</p>
                    ) : null}

                    <p className="mt-2 text-xs font-semibold text-ink/60">
                      {itemQty(item)} pcs
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-clay bg-white p-6">
              <h2 className="text-lg font-black uppercase tracking-tight">
                Contact details
              </h2>
              {/* Hidden spam trap: real visitors never see or fill this field. */}
              <div
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <input
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="label" htmlFor="name">
                    Name *
                  </label>
                  <input
                    id="name"
                    className="input mt-1"
                    value={contact.name}
                    onChange={(e) =>
                      setContact({ ...contact, name: e.target.value })
                    }
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="email">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="input mt-1"
                    value={contact.email}
                    onChange={(e) =>
                      setContact({ ...contact, email: e.target.value })
                    }
                    autoComplete="email"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label" htmlFor="company">
                      Company / Team
                    </label>
                    <input
                      id="company"
                      className="input mt-1"
                      value={contact.company ?? ""}
                      onChange={(e) =>
                        setContact({ ...contact, company: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="country">
                      Country *
                    </label>
                    <input
                      id="country"
                      className="input mt-1"
                      value={contact.country}
                      onChange={(e) =>
                        setContact({ ...contact, country: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label" htmlFor="sport">
                      Sport
                    </label>
                    <select
                      id="sport"
                      className="input mt-1"
                      value={contact.sport ?? ""}
                      onChange={(e) =>
                        setContact({ ...contact, sport: e.target.value })
                      }
                    >
                      <option value="">Select a sport</option>
                      <option>Basketball</option>
                      <option>Soccer</option>
                      <option>Volleyball</option>
                      <option>Racket Sports</option>
                      <option>Running</option>
                      <option>Track &amp; Field</option>
                      <option>Rowing</option>
                      <option>Other / Multi-sport</option>
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="totalPlayers">
                      Total players
                    </label>
                    <input
                      id="totalPlayers"
                      type="number"
                      min={1}
                      className="input mt-1"
                      value={totalPlayers}
                      onChange={(e) => setTotalPlayers(e.target.value)}
                      placeholder="e.g. 15"
                    />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="phone">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="phone"
                    className="input mt-1"
                    value={contact.phone ?? ""}
                    onChange={(e) =>
                      setContact({ ...contact, phone: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label" htmlFor="postalCode">
                      Postal code
                    </label>
                    <input
                      id="postalCode"
                      className="input mt-1"
                      value={contact.postalCode ?? ""}
                      onChange={(e) =>
                        setContact({ ...contact, postalCode: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="targetDate">
                      Target in-hand date
                    </label>
                    <input
                      id="targetDate"
                      type="date"
                      className="input mt-1"
                      value={contact.targetDate ?? ""}
                      onChange={(e) =>
                        setContact({ ...contact, targetDate: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="notes">
                    Order notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    className="input mt-1"
                    value={contact.notes ?? ""}
                    onChange={(e) =>
                      setContact({ ...contact, notes: e.target.value })
                    }
                    placeholder="Deadline, delivery city, custom colors…"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="uploads">
                    Roster / artwork files (optional)
                  </label>
                  <label
                    htmlFor="uploads"
                    className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-volt hover:text-ink"
                  >
                    Choose files
                  </label>
                  <input
                    id="uploads"
                    type="file"
                    multiple
                    accept={UPLOAD_ACCEPT}
                    onChange={(e) => {
                      void handleFiles(e.target.files);
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />
                  <p className="mt-1.5 text-[11px] leading-5 text-muted">
                    Player roster (CSV/Excel) or your logo &amp; artwork (PDF or
                    images). Max 5 MB per file, up to 10 files.
                  </p>
                  {uploads.length > 0 || uploadingCount > 0 ? (
                    <ul className="mt-2 space-y-1.5">
                      {uploads.map((u, index) => (
                        <li
                          key={u.path}
                          className="flex items-center justify-between gap-3 rounded-lg border border-clay bg-bone px-3 py-1.5 text-xs"
                        >
                          <span className="truncate">
                            <span className="font-semibold">{u.name}</span>{" "}
                            <span className="text-muted">
                              ({formatBytes(u.size)})
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setUploads((prev) =>
                                prev.filter((_, i) => i !== index),
                              )
                            }
                            className="shrink-0 font-semibold text-muted underline-offset-2 hover:text-ink hover:underline"
                            aria-label={`Remove ${u.name}`}
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                      {uploadingCount > 0 ? (
                        <li className="px-3 text-xs text-muted">
                          Uploading… ({uploadingCount})
                        </li>
                      ) : null}
                    </ul>
                  ) : null}
                  {uploadError ? (
                    <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                      {uploadError}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-clay pt-4">
                <p className="text-sm text-muted">
                  Total:{" "}
                  <span className="font-bold text-ink">{totalQty}</span> pcs
                </p>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                >
                  {error}
                </p>
              ) : null}
              {!valid ? (
                <p className="mt-4 text-xs text-muted">
                  {totalQty > 0
                    ? "Enter your name, a valid email address and country to submit."
                    : "Set a quantity of at least one piece to submit."}
                </p>
              ) : null}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!valid || submitting || uploadingCount > 0}
                className="btn-dark mt-5 w-full disabled:cursor-not-allowed disabled:opacity-40"
              >
                {submitting
                  ? "Submitting…"
                  : uploadingCount > 0
                    ? "Uploading files…"
                    : "Submit inquiry"}
              </button>
              <p className="mt-3 text-[11px] leading-5 text-muted">
                Submitting an inquiry is free and without obligation. Pricing
                follows in a proforma invoice.
              </p>
              <p className="mt-2 text-[11px] leading-5 text-muted">
                Privacy: we use your contact details, size breakdown and any
                uploaded files only to prepare and produce your team order. We
                never share them with third parties and keep them only as long
                as needed to serve your inquiry and order.
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
