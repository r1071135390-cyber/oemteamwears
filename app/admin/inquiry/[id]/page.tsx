import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin";
import { resolveProductImage } from "@/lib/data";
import { itemQty, type Quote } from "@/lib/inquiry";
import { getInquiryById } from "@/lib/store";
import QuoteEditor from "@/components/QuoteEditor";

export const metadata: Metadata = { robots: { index: false } };
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminInquiryPage({ params }: PageProps) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { id } = await params;
  const inquiry = await getInquiryById(id);
  if (!inquiry) notFound();

  return (
    <section className="container-page py-12">
      <Link
        href="/admin"
        className="text-xs font-semibold uppercase tracking-[0.16em] text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        ← All inquiries
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{inquiry.status}</p>
          <h1 className="mt-2 font-mono text-2xl font-black tracking-tight">
            {inquiry.ref}
          </h1>
          <p className="mt-1 text-xs text-muted">
            Received {new Date(inquiry.createdAt).toLocaleString("en-US")}
          </p>
        </div>
        {inquiry.status !== "pending" ? (
          <Link
            href={`/quote/${inquiry.ref}`}
            className="btn-dark px-5 py-2.5 text-xs"
          >
            View quote / PI
          </Link>
        ) : null}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-clay bg-white p-6">
            <h2 className="text-sm font-black uppercase tracking-tight">
              Customer
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Name</dt>
                <dd className="font-semibold">{inquiry.contact.name}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Email</dt>
                <dd>{inquiry.contact.email}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Company</dt>
                <dd>{inquiry.contact.company ?? "—"}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Country</dt>
                <dd>{inquiry.contact.country}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Phone</dt>
                <dd>{inquiry.contact.phone ?? "—"}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Notes</dt>
                <dd className="whitespace-pre-line">
                  {inquiry.contact.notes ?? "—"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-clay bg-white p-6">
            <h2 className="text-sm font-black uppercase tracking-tight">
              Requested items
            </h2>
            <div className="mt-4 space-y-4">
              {inquiry.items.map((item) => (
                <div key={item.slug} className="flex gap-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#FAF9F6]">
                    <img
                      src={resolveProductImage(item.slug, item.image)}
                      alt={item.nameEn}
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Style {item.styleCode ?? item.id} · {item.categoryName}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-5">
                      {item.nameEn}
                    </p>
                    <p className="mt-1 text-xs text-ink/70">
                      {item.sizes
                        .filter((s) => s.qty > 0)
                        .map((s) => `${s.size}×${s.qty}`)
                        .join(", ")}
                      {" — "}
                      <span className="font-bold">{itemQty(item)} pcs</span>
                    </p>
                    {item.note ? (
                      <p className="mt-1 text-xs text-muted">Note: {item.note}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <QuoteEditor
          inquiryId={inquiry.id}
          items={inquiry.items.map((item) => ({
            slug: item.slug,
            id: item.id,
            nameEn: item.nameEn,
          }))}
          qtyBySlug={Object.fromEntries(
            inquiry.items.map((item) => [item.slug, itemQty(item)]),
          )}
          existing={inquiry.quote as Quote | undefined}
          status={inquiry.status}
        />
      </div>
    </section>
  );
}
