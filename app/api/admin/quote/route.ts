import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import {
  generatePiNumber,
  itemQty,
  type Quote,
  type QuoteLine,
} from "@/lib/inquiry";
import { getInquiryById, updateInquiry } from "@/lib/store";

type Payload = {
  inquiryId?: string;
  lines?: { slug?: string; unitPrice?: number }[];
  shipping?: number;
  note?: string;
  paymentTerms?: string;
};

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.inquiryId) {
    return NextResponse.json({ error: "Missing inquiryId." }, { status: 400 });
  }

  const inquiry = await getInquiryById(body.inquiryId);
  if (!inquiry) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  const priceBySlug = new Map(
    (body.lines ?? [])
      .filter((l) => l.slug && Number(l.unitPrice) > 0)
      .map((l) => [l.slug as string, Number(l.unitPrice)]),
  );

  const lines: QuoteLine[] = [];
  for (const item of inquiry.items) {
    const unitPrice = priceBySlug.get(item.slug);
    if (unitPrice === undefined) {
      return NextResponse.json(
        { error: `Missing unit price for style ${item.id}.` },
        { status: 400 },
      );
    }
    lines.push({
      slug: item.slug,
      id: item.id,
      nameEn: item.nameEn,
      qty: itemQty(item),
      unitPrice,
    });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const shipping = Math.max(0, Number(body.shipping) || 0);

  const quote: Quote = {
    lines,
    currency: "USD",
    subtotal: Math.round(subtotal * 100) / 100,
    shipping,
    total: Math.round((subtotal + shipping) * 100) / 100,
    note: body.note?.trim() || undefined,
    paymentTerms: body.paymentTerms?.trim() || undefined,
    piNumber: generatePiNumber(),
  };

  const now = new Date();
  await updateInquiry(inquiry.id, {
    quote,
    status: "quoted",
    quotedAt: now.toISOString(),
  });

  return NextResponse.json({ ref: inquiry.ref, piNumber: quote.piNumber });
}
