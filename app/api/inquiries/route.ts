import { NextResponse } from "next/server";
import {
  generateRef,
  itemQty,
  sanitizePersonalization,
  sanitizeRoster,
  type Inquiry,
  type InquiryContact,
  type InquiryItem,
  type InquiryUpload,
} from "@/lib/inquiry";
import { createInquiry } from "@/lib/store";
import { sendInquiryNotification } from "@/lib/email";
import { SITE } from "@/lib/site";

type Payload = {
  contact?: Partial<InquiryContact>;
  items?: InquiryItem[];
  uploads?: InquiryUpload[];
  /** Hidden spam trap on the inquiry page; filled only by bots. */
  website?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // The trap is invisible, so a visitor can never clear it themselves: give
  // them the sales email instead of a bare "try again" that would fail again.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json(
      {
        error: `We could not accept this submission. Please email us at ${SITE.email}.`,
      },
      { status: 400 },
    );
  }

  const contact = body.contact;
  if (
    !contact ||
    typeof contact.name !== "string" ||
    !contact.name.trim() ||
    typeof contact.email !== "string" ||
    !/.+@.+\..+/.test(contact.email) ||
    typeof contact.country !== "string" ||
    !contact.country.trim()
  ) {
    return NextResponse.json(
      { error: "Name, a valid email and country are required." },
      { status: 400 },
    );
  }

  const items = (body.items ?? [])
    .filter(
      (item) =>
        item.slug &&
        item.id &&
        item.nameEn &&
        Array.isArray(item.sizes) &&
        itemQty(item) > 0,
    )
    .map((item) => {
      // Optional personalization / roster: whitelist-validate and drop
      // the whole object on invalid input — never fail the request.
      const personalization = sanitizePersonalization(item.personalization);
      const roster = sanitizeRoster(item.roster);
      return {
        ...item,
        // 颜色选项: 仅接受字符串数组, 截断防滥用
        colors: Array.isArray(item.colors)
          ? item.colors.filter((c) => typeof c === "string").slice(0, 30)
          : undefined,
        ...(personalization ? { personalization } : {}),
        ...(roster ? { roster } : {}),
      };
    });
  if (items.length === 0) {
    return NextResponse.json(
      { error: "Your inquiry list is empty." },
      { status: 400 },
    );
  }

  // Optional roster/artwork uploads; validate shape and strip anything odd.
  const uploads = (body.uploads ?? [])
    .filter(
      (u) =>
        u &&
        typeof u.name === "string" &&
        typeof u.path === "string" &&
        typeof u.size === "number" &&
        u.path.includes("/") &&
        !u.path.includes(".."),
    )
    .slice(0, 10)
    .map((u) => ({
      name: u.name.slice(0, 120),
      path: u.path.slice(0, 200),
      size: Math.max(0, Math.round(u.size)),
    }));

  const now = new Date();
  const inquiry: Inquiry = {
    id: crypto.randomUUID(),
    ref: generateRef(now),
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
      totalPlayers:
        typeof contact.totalPlayers === "number" &&
        Number.isFinite(contact.totalPlayers) &&
        contact.totalPlayers > 0
          ? Math.round(contact.totalPlayers)
          : undefined,
      uploads: uploads.length > 0 ? uploads : undefined,
    },
    items,
    status: "pending",
    createdAt: now.toISOString(),
  };

  try {
    await createInquiry(inquiry);
  } catch (error) {
    console.error("[inquiries] create failed", error);
    return NextResponse.json(
      {
        error: `Could not save your inquiry. Please try again, or email us at ${SITE.email}.`,
      },
      { status: 500 },
    );
  }

  // Notify sales by email; a mail failure must never lose the inquiry.
  const emailed = await sendInquiryNotification(inquiry);
  if (!emailed) {
    console.error("[inquiries] notification email failed for", inquiry.ref);
  }

  return NextResponse.json({ ref: inquiry.ref });
}
