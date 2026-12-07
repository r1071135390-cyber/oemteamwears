import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { formatUSD, type Inquiry } from "@/lib/inquiry";
import { getInquiryByRef } from "@/lib/store";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const PAGE = { width: 595.28, height: 841.87 }; // A4
const MARGIN = 48;
const INK = rgb(0.047, 0.059, 0.051);
const MUTED = rgb(0.45, 0.45, 0.44);
const LINE = rgb(0.9, 0.89, 0.86);

function wrapText(
  text: string,
  font: { widthOfTextAtSize: (t: string, s: number) => number },
  size: number,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ ref: string }> },
) {
  const { ref } = await params;
  const inquiry: Inquiry | undefined = await getInquiryByRef(ref);
  if (!inquiry || !inquiry.quote) {
    return new Response("Quote not found", { status: 404 });
  }
  const quote = inquiry.quote;

  const doc = await PDFDocument.create();
  const page = doc.addPage([PAGE.width, PAGE.height]);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let y = PAGE.height - MARGIN;

  // Header
  page.drawText(SITE.name.toUpperCase(), {
    x: MARGIN,
    y: y - 12,
    size: 16,
    font: bold,
    color: INK,
  });
  page.drawText("PROFORMA INVOICE", {
    x: PAGE.width - MARGIN - bold.widthOfTextAtSize("PROFORMA INVOICE", 14),
    y: y - 12,
    size: 14,
    font: bold,
    color: INK,
  });
  y -= 30;
  page.drawText(SITE.tagline, {
    x: MARGIN,
    y,
    size: 9,
    font: regular,
    color: MUTED,
  });
  page.drawText(`${SITE.email} · Made-to-order teamwear · Global shipping`, {
    x: PAGE.width - MARGIN - regular.widthOfTextAtSize(
      `${SITE.email} · Made-to-order teamwear · Global shipping`,
      9,
    ),
    y,
    size: 9,
    font: regular,
    color: MUTED,
  });
  y -= 24;
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE.width - MARGIN, y },
    thickness: 1,
    color: INK,
  });

  // Invoice meta
  y -= 26;
  page.drawText(`No.: ${quote.piNumber}`, {
    x: PAGE.width - MARGIN - bold.widthOfTextAtSize(`No.: ${quote.piNumber}`, 10),
    y,
    size: 10,
    font: bold,
    color: INK,
  });
  page.drawText(
    `Issued: ${
      inquiry.quotedAt
        ? new Date(inquiry.quotedAt).toLocaleDateString("en-US")
        : ""
    }`,
    {
      x: PAGE.width - MARGIN - bold.widthOfTextAtSize(
        `Issued: ${
          inquiry.quotedAt
            ? new Date(inquiry.quotedAt).toLocaleDateString("en-US")
            : ""
        }`,
        10,
      ),
      y: y - 14,
      size: 10,
      font: bold,
      color: INK,
    },
  );
  page.drawText(
    inquiry.status === "paid"
      ? "Status: PAID"
      : "Status: Awaiting payment",
    {
      x: PAGE.width - MARGIN - bold.widthOfTextAtSize(
        inquiry.status === "paid" ? "Status: PAID" : "Status: Awaiting payment",
        10,
      ),
      y: y - 28,
      size: 10,
      font: bold,
      color: INK,
    },
  );

  // Bill to
  page.drawText("TO", { x: MARGIN, y, size: 8, font: bold, color: MUTED });
  page.drawText(inquiry.contact.name, {
    x: MARGIN,
    y: y - 14,
    size: 11,
    font: bold,
    color: INK,
  });
  const billLines = [
    inquiry.contact.company,
    inquiry.contact.country,
    inquiry.contact.email,
    inquiry.contact.phone,
  ]
    .filter((v): v is string => Boolean(v))
    .flatMap((v) => wrapText(v, regular, 9, 220));
  billLines.forEach((line, i) => {
    page.drawText(line, {
      x: MARGIN,
      y: y - 28 - i * 12,
      size: 9,
      font: regular,
      color: INK,
    });
  });
  page.drawText(`Inquiry ref: ${inquiry.ref}`, {
    x: MARGIN,
    y: y - 28 - billLines.length * 12,
    size: 9,
    font: regular,
    color: MUTED,
  });

  y -= 48 + billLines.length * 12;
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE.width - MARGIN, y },
    thickness: 1,
    color: LINE,
  });

  // Table header
  const colStyle = { style: 0, qty: 300, unit: 370, amount: PAGE.width - MARGIN };
  y -= 20;
  page.drawText("STYLE", { x: MARGIN, y, size: 8, font: bold, color: MUTED });
  page.drawText("ITEM", { x: MARGIN + 60, y, size: 8, font: bold, color: MUTED });
  page.drawText("QTY", { x: colStyle.qty, y, size: 8, font: bold, color: MUTED });
  page.drawText("UNIT PRICE", {
    x: colStyle.unit,
    y,
    size: 8,
    font: bold,
    color: MUTED,
  });
  page.drawText("AMOUNT", {
    x: colStyle.amount - bold.widthOfTextAtSize("AMOUNT", 8),
    y,
    size: 8,
    font: bold,
    color: MUTED,
  });

  // Rows
  y -= 8;
  for (const line of quote.lines) {
    const itemLines = wrapText(line.nameEn, regular, 9, colStyle.qty - 70);
    const rowHeight = Math.max(itemLines.length * 12, 12) + 12;
    y -= rowHeight;
    page.drawText(line.id, {
      x: MARGIN,
      y: y + 8,
      size: 9,
      font: bold,
      color: INK,
    });
    itemLines.forEach((text, i) => {
      page.drawText(text, {
        x: MARGIN + 60,
        y: y + 8 - i * 12,
        size: 9,
        font: regular,
        color: INK,
      });
    });
    page.drawText(String(line.qty), {
      x: colStyle.qty,
      y: y + 8,
      size: 9,
      font: regular,
      color: INK,
    });
    page.drawText(formatUSD(line.unitPrice), {
      x: colStyle.unit,
      y: y + 8,
      size: 9,
      font: regular,
      color: INK,
    });
    page.drawText(formatUSD(line.unitPrice * line.qty), {
      x: colStyle.amount - regular.widthOfTextAtSize(formatUSD(line.unitPrice * line.qty), 9),
      y: y + 8,
      size: 9,
      font: bold,
      color: INK,
    });
    page.drawLine({
      start: { x: MARGIN, y },
      end: { x: PAGE.width - MARGIN, y },
      thickness: 0.5,
      color: LINE,
    });
  }

  // Totals
  y -= 24;
  const totalLabel = `Total (${quote.currency})`;
  page.drawText("Subtotal", {
    x: colStyle.unit,
    y,
    size: 9,
    font: regular,
    color: MUTED,
  });
  page.drawText(formatUSD(quote.subtotal), {
    x: colStyle.amount - regular.widthOfTextAtSize(formatUSD(quote.subtotal), 9),
    y,
    size: 9,
    font: regular,
    color: INK,
  });
  if (quote.shipping > 0) {
    y -= 14;
    page.drawText("Shipping", {
      x: colStyle.unit,
      y,
      size: 9,
      font: regular,
      color: MUTED,
    });
    page.drawText(formatUSD(quote.shipping), {
      x: colStyle.amount - regular.widthOfTextAtSize(formatUSD(quote.shipping), 9),
      y,
      size: 9,
      font: regular,
      color: INK,
    });
  }
  y -= 18;
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE.width - MARGIN, y },
    thickness: 1,
    color: INK,
  });
  y -= 18;
  page.drawText(totalLabel, {
    x: colStyle.unit,
    y,
    size: 11,
    font: bold,
    color: INK,
  });
  page.drawText(formatUSD(quote.total), {
    x: colStyle.amount - bold.widthOfTextAtSize(formatUSD(quote.total), 11),
    y,
    size: 11,
    font: bold,
    color: INK,
  });

  // Terms & notes
  y -= 36;
  if (quote.paymentTerms) {
    page.drawText(`Payment terms: ${quote.paymentTerms}`, {
      x: MARGIN,
      y,
      size: 9,
      font: regular,
      color: INK,
    });
    y -= 14;
  }
  if (quote.note) {
    for (const line of wrapText(`Notes: ${quote.note}`, regular, 9, PAGE.width - MARGIN * 2)) {
      page.drawText(line, { x: MARGIN, y, size: 9, font: regular, color: INK });
      y -= 14;
    }
  }

  // Footer
  page.drawText(
    "This proforma invoice is a quotation and order confirmation — not a tax invoice. Valid for 30 days unless agreed otherwise.",
    {
      x: MARGIN,
      y: MARGIN,
      size: 7.5,
      font: regular,
      color: MUTED,
    },
  );

  const bytes = await doc.save();

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${quote.piNumber}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
