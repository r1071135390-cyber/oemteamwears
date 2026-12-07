import { NextResponse } from "next/server";
import Stripe from "stripe";
import type { Inquiry } from "@/lib/inquiry";
import { getInquiryByRef, updateInquiry } from "@/lib/store";

export const runtime = "nodejs";

function baseUrl(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  return new URL(request.url).origin;
}

function cents(amount: number): number {
  return Math.round(amount * 100);
}

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe is not configured yet. Please pay by bank transfer." },
      { status: 501 },
    );
  }

  let body: { ref?: string };
  try {
    body = (await request.json()) as { ref?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (!body.ref) {
    return NextResponse.json({ error: "Missing ref." }, { status: 400 });
  }

  let inquiry: Inquiry | undefined;
  try {
    inquiry = await getInquiryByRef(body.ref);
  } catch (error) {
    console.error("[checkout] load failed", error);
    return NextResponse.json(
      { error: "Could not load your quote. Please try again." },
      { status: 500 },
    );
  }

  if (!inquiry || !inquiry.quote) {
    return NextResponse.json({ error: "Quote not found." }, { status: 404 });
  }
  if (inquiry.status === "paid") {
    return NextResponse.json(
      { error: "This invoice is already paid." },
      { status: 409 },
    );
  }

  const { quote } = inquiry;
  // fetch-based HTTP client: works on Node and Cloudflare Workers alike
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    httpClient: Stripe.createFetchHttpClient(),
  });

  const lineItems = quote.lines.map((line) => ({
    quantity: line.qty,
    price_data: {
      currency: "usd",
      unit_amount: cents(line.unitPrice),
      product_data: {
        name: `${line.nameEn} (Style ${line.id})`.slice(0, 120),
      },
    },
  }));
  if (quote.shipping > 0) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: cents(quote.shipping),
        product_data: { name: "Shipping" },
      },
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: inquiry.contact.email,
      client_reference_id: inquiry.ref,
      metadata: { ref: inquiry.ref },
      line_items: lineItems,
      success_url: `${baseUrl(request)}/quote/${inquiry.ref}?paid=1`,
      cancel_url: `${baseUrl(request)}/quote/${inquiry.ref}`,
    });

    await updateInquiry(inquiry.id, { stripeSessionId: session.id });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[checkout] session failed", error);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 },
    );
  }
}
