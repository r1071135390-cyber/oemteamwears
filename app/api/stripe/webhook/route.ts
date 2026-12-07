import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getInquiryByRef, updateInquiry } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured." },
      { status: 500 },
    );
  }

  // fetch-based HTTP client: works on Node and Cloudflare Workers alike
  const stripe = new Stripe(key, {
    httpClient: Stripe.createFetchHttpClient(),
  });
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      payload,
      signature,
      secret,
    );
  } catch (error) {
    console.error("[stripe-webhook] signature verification failed", error);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const ref = session.metadata?.ref ?? session.client_reference_id;
    if (ref) {
      try {
        const inquiry = await getInquiryByRef(ref);
        if (inquiry && inquiry.status !== "paid") {
          await updateInquiry(inquiry.id, {
            status: "paid",
            paidAt: new Date().toISOString(),
          });
        }
      } catch (error) {
        console.error("[stripe-webhook] update failed", error);
        return NextResponse.json(
          { error: "Failed to mark paid." },
          { status: 500 },
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
