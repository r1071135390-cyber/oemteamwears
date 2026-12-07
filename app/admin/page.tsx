import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin";
import { itemQty, type InquiryStatus } from "@/lib/inquiry";
import { listInquiries } from "@/lib/store";

export const metadata: Metadata = { robots: { index: false } };
export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<InquiryStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  quoted: "bg-sky-100 text-sky-800",
  paid: "bg-green-100 text-green-800",
};

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  let inquiries: Awaited<ReturnType<typeof listInquiries>> = [];
  let loadError: string | undefined;
  try {
    inquiries = await listInquiries();
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Failed to load inquiries.";
  }

  return (
    <section className="container-page py-12">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-2 text-3xl font-black uppercase tracking-tight">
            Inquiries
          </h1>
        </div>
        <a
          href="/api/admin/logout"
          className="rounded-full border border-ink/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition hover:border-ink"
        >
          Sign out
        </a>
      </div>

      {loadError ? (
        <p className="mt-8 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {loadError}
        </p>
      ) : inquiries.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-clay bg-white p-10 text-center text-sm text-ink/60">
          No inquiries yet.
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-clay bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-clay text-[10px] uppercase tracking-[0.16em] text-muted">
                <th className="px-5 py-3 font-semibold">Ref</th>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Items</th>
                <th className="px-5 py-3 font-semibold">Qty</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-b border-clay/60 last:border-0">
                  <td className="px-5 py-3 font-mono text-xs font-semibold">
                    {inquiry.ref}
                  </td>
                  <td className="px-5 py-3 text-xs text-muted">
                    {inquiry.createdAt.slice(0, 10)}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-semibold">{inquiry.contact.name}</p>
                    <p className="text-xs text-muted">
                      {inquiry.contact.company ?? inquiry.contact.country}
                      {" · "}
                      {inquiry.contact.email}
                    </p>
                  </td>
                  <td className="px-5 py-3">{inquiry.items.length}</td>
                  <td className="px-5 py-3">
                    {inquiry.items.reduce((sum, it) => sum + itemQty(it), 0)}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${STATUS_STYLES[inquiry.status]}`}
                    >
                      {inquiry.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/admin/inquiry/${inquiry.id}`}
                      className="text-xs font-semibold underline underline-offset-4 hover:text-muted"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
