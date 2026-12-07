import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import type { InquiryStatus } from "@/lib/inquiry";
import { getInquiryById, updateInquiry } from "@/lib/store";

const ALLOWED: InquiryStatus[] = ["pending", "quoted", "paid"];

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: { inquiryId?: string; status?: string };
  try {
    body = (await request.json()) as { inquiryId?: string; status?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.inquiryId || !ALLOWED.includes(body.status as InquiryStatus)) {
    return NextResponse.json(
      { error: "Missing or invalid inquiryId/status." },
      { status: 400 },
    );
  }

  const inquiry = await getInquiryById(body.inquiryId);
  if (!inquiry) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  const patch: {
    status: InquiryStatus;
    paidAt?: string;
  } = { status: body.status as InquiryStatus };
  if (patch.status === "paid") patch.paidAt = new Date().toISOString();

  await updateInquiry(inquiry.id, patch);
  return NextResponse.json({ ok: true });
}
