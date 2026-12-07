import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PayButton from "@/components/PayButton";
import PrintButton from "@/components/PrintButton";
import { formatUSD } from "@/lib/inquiry";
import { getInquiryByRef } from "@/lib/store";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proforma Invoice",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ ref: string }>;
};

export default async function QuotePage({ params }: PageProps) {
  const { ref } = await params;
  const inquiry = await getInquiryByRef(ref);
  if (!inquiry) notFound();

  const quote = inquiry.quote;

  return (
    <section className="container-page py-10 print:py-0">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-ink"
        >
          ← {SITE.shortName} Teamwear
        </Link>
        {quote ? (
          <div className="flex gap-3">
            <PrintButton label={inquiry.status === "paid" ? "Print receipt" : "Print"} />
            <a
              href={`/api/pi/${inquiry.ref}/pdf`}
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition hover:border-ink"
            >
              Download PDF
            </a>
          </div>
        ) : null}
      </div>

      <div className="print-area rounded-3xl border border-clay bg-white p-8 sm:p-12 print:rounded-none print:border-0">
        {/* PI header */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-ink/10 pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lg font-black text-volt">
                O
              </span>
              <div>
                <p className="text-lg font-black uppercase tracking-tight">
                  {SITE.name}
                </p>
                <p className="text-xs text-muted">{SITE.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-muted">
              {SITE.email}
              <br />
              Made-to-order teamwear · Global shipping
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-black uppercase tracking-tight">
              Proforma Invoice
            </p>
            {quote ? (
              <>
                <p className="mt-2 font-mono text-sm font-bold">
                  {quote.piNumber}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Issued{" "}
                  {inquiry.quotedAt
                    ? new Date(inquiry.quotedAt).toLocaleDateString("en-US")
                    : ""}
                </p>
              </>
            ) : (
              <p className="mt-2 font-mono text-sm font-bold">{inquiry.ref}</p>
            )}
            {inquiry.status === "paid" ? (
              <p className="mt-3 inline-block rounded-full bg-green-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-green-800">
                Paid
              </p>
            ) : inquiry.status === "quoted" ? (
              <p className="mt-3 inline-block rounded-full bg-sky-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-800">
                Awaiting payment
              </p>
            ) : (
              <p className="mt-3 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-800">
                Quote in preparation
              </p>
            )}
          </div>
        </div>

        {/* Parties */}
        <div className="grid gap-8 border-b border-ink/10 py-8 sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              To
            </p>
            <p className="mt-2 text-sm font-bold">{inquiry.contact.name}</p>
            <p className="mt-1 text-sm leading-6 text-ink/70">
              {inquiry.contact.company ? (
                <>
                  {inquiry.contact.company}
                  <br />
                </>
              ) : null}
              {inquiry.contact.country}
              <br />
              {inquiry.contact.email}
              {inquiry.contact.phone ? (
                <>
                  <br />
                  {inquiry.contact.phone}
                </>
              ) : null}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Inquiry reference
            </p>
            <p className="mt-2 font-mono text-sm font-bold">{inquiry.ref}</p>
            <p className="mt-1 text-xs text-muted">
              Received{" "}
              {new Date(inquiry.createdAt).toLocaleDateString("en-US")}
            </p>
          </div>
        </div>

        {/* Body */}
        {quote ? (
          <>
            <table className="mt-2 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ink/15 text-[10px] uppercase tracking-[0.16em] text-muted">
                  <th className="py-3 font-bold">Style</th>
                  <th className="py-3 font-bold">Item</th>
                  <th className="py-3 text-right font-bold">Qty</th>
                  <th className="py-3 text-right font-bold">Unit price</th>
                  <th className="py-3 text-right font-bold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {quote.lines.map((line) => (
                  <tr key={line.slug} className="border-b border-ink/10">
                    <td className="py-3 pr-3 align-top font-mono text-xs font-bold">
                      {line.id}
                    </td>
                    <td className="py-3 pr-3 align-top">
                      {line.nameEn}
                    </td>
                    <td className="py-3 text-right align-top">{line.qty}</td>
                    <td className="py-3 text-right align-top">
                      {formatUSD(line.unitPrice)}
                    </td>
                    <td className="py-3 text-right align-top font-semibold">
                      {formatUSD(line.unitPrice * line.qty)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4} className="py-2 text-right text-muted">
                    Subtotal
                  </td>
                  <td className="py-2 text-right font-semibold">
                    {formatUSD(quote.subtotal)}
                  </td>
                </tr>
                {quote.shipping > 0 ? (
                  <tr>
                    <td colSpan={4} className="py-2 text-right text-muted">
                      Shipping
                    </td>
                    <td className="py-2 text-right font-semibold">
                      {formatUSD(quote.shipping)}
                    </td>
                  </tr>
                ) : null}
                <tr className="border-t border-ink/15">
                  <td colSpan={4} className="py-3 text-right font-bold">
                    Total ({quote.currency})
                  </td>
                  <td className="py-3 text-right text-lg font-black">
                    {formatUSD(quote.total)}
                  </td>
                </tr>
              </tfoot>
            </table>

            <div className="mt-6 border-t border-ink/10 pt-6">
              {quote.paymentTerms ? (
                <p className="text-sm leading-6 text-ink/70">
                  <span className="font-bold">Payment terms: </span>
                  {quote.paymentTerms}
                </p>
              ) : null}
              {quote.note ? (
                <p className="mt-3 text-sm leading-6 text-ink/70">
                  <span className="font-bold">Notes: </span>
                  <span className="whitespace-pre-line">{quote.note}</span>
                </p>
              ) : null}
            </div>

            {inquiry.status === "paid" ? (
              <div className="mt-8 rounded-2xl bg-green-50 p-6 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-800">
                  Payment received
                </p>
                <p className="mt-2 text-sm text-green-800/80">
                  Thank you! Your order is confirmed and entered into
                  production. We will contact you about artwork approval and
                  the delivery schedule.
                </p>
                {inquiry.paidAt ? (
                  <p className="mt-2 text-xs text-green-800/60">
                    Paid {new Date(inquiry.paidAt).toLocaleString("en-US")}
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="mt-8">
                <div className="no-print rounded-2xl bg-volt/20 p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.16em]">
                    Ready to order?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    Pay securely by card through Stripe. Production starts once
                    payment (or the agreed deposit) is received.
                  </p>
                  <div className="mt-4">
                    <PayButton
                      refId={inquiry.ref}
                      label={`Pay ${formatUSD(quote.total)} now`}
                    />
                  </div>
                </div>
                <p className="mt-4 text-xs leading-5 text-muted">
                  This proforma invoice is a quotation and order confirmation —
                  it is not a tax invoice. Valid for 30 days unless agreed
                  otherwise.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="mt-2 py-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em]">
              Quote in preparation
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink/70">
              We have received your inquiry and are preparing unit pricing.
              This page will update with your proforma invoice and a payment
              link — usually within one working day.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
