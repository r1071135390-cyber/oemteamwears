import type { Inquiry, InquiryItem } from "./inquiry";
import { itemQty } from "./inquiry";
import { FONT_NAME_BY_ID } from "./font-names";

const NOTIFY_TO = process.env.NOTIFY_EMAIL ?? "ramon@oemteamwears.com";
const NOTIFY_FROM =
  process.env.NOTIFY_FROM_EMAIL ?? "OEMTeamwears Inquiries <inquiries@oemteamwears.com>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function personalizationLine(item: InquiryItem): string {
  const p = item.personalization;
  if (!p) return "";
  const who = [p.name ? escapeHtml(p.name) : "", p.number ? `#${escapeHtml(p.number)}` : ""]
    .filter(Boolean)
    .join(" ");
  const nameFont = FONT_NAME_BY_ID[p.nameFont] ?? escapeHtml(p.nameFont);
  const numberFont = FONT_NAME_BY_ID[p.numberFont] ?? escapeHtml(p.numberFont);
  const outline = p.outlineColor
    ? `${p.outlineWidth ?? 0}px ${escapeHtml(p.outlineColor)}`
    : "none";
  return `<br><span style="color:#666;">Personalization: ${who || "—"} — font: ${escapeHtml(nameFont)}/${escapeHtml(numberFont)}, fill ${escapeHtml(p.fillColor)}, outline ${outline}</span>`;
}

function rosterLine(item: InquiryItem): string {
  const roster = item.roster ?? [];
  if (!roster.length) return "";
  const list = roster
    .map((r) => {
      const label = [escapeHtml(r.name), r.number ? `#${escapeHtml(r.number)}` : ""]
        .filter(Boolean)
        .join(" ");
      return r.size ? `${label} (${escapeHtml(r.size)})` : label;
    })
    .join(", ");
  return `<br><span style="color:#666;">Roster (${roster.length} players): ${list}</span>`;
}

function itemRow(item: InquiryItem): string {
  const sizeList = item.sizes
    .map((s) => `${escapeHtml(s.size)} × ${s.qty}`)
    .join(", ");
  const note = item.note
    ? `<br><span style="color:#666;">Note: ${escapeHtml(item.note)}</span>`
    : "";
  const colorImgs = (item.colors ?? []).slice(0, 8);
  const colors = colorImgs.length
    ? `<br><span style="color:#666;">Colors:</span><br>${colorImgs
        .map(
          (c) =>
            `<img src="https://www.oemteamwears.com${escapeHtml(c.startsWith("/") ? c : `/${c}`)}" alt="color" width="56" height="56" style="display:inline-block;vertical-align:middle;margin:3px;border:1px solid #eee;border-radius:6px;object-fit:contain;background:#fff;padding:2px;">`,
        )
        .join("")}${(item.colors ?? []).length > 8 ? `<span style="color:#999;">+${(item.colors ?? []).length - 8} more</span>` : ""}`
    : "";
  return `
    <tr>
      <td style="padding:8px 10px;border-bottom:1px solid #eee;">
        <a href="https://www.oemteamwears.com/products/${escapeHtml(item.categorySlug)}/${escapeHtml(item.slug)}"
           style="color:#111;text-decoration:none;font-weight:600;">${escapeHtml(item.nameEn)}</a>
        <span style="color:#888;">&nbsp;(#${escapeHtml(String(item.id))})</span>${colors}${note}${personalizationLine(item)}${rosterLine(item)}
      </td>
      <td style="padding:8px 10px;border-bottom:1px solid #eee;white-space:nowrap;">${sizeList}</td>
      <td style="padding:8px 10px;border-bottom:1px solid #eee;text-align:right;font-weight:700;">${itemQty(item)}</td>
    </tr>`;
}

export function buildInquiryEmailHtml(inquiry: Inquiry): string {
  const c = inquiry.contact;
  const totalQty = inquiry.items.reduce((sum, item) => sum + itemQty(item), 0);
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
    <h2 style="margin:0 0 4px;">New inquiry ${escapeHtml(inquiry.ref)}</h2>
    <p style="margin:0 0 16px;color:#666;">Received ${escapeHtml(new Date(inquiry.createdAt).toUTCString())}</p>
    <table style="border-collapse:collapse;width:100%;margin-bottom:20px;">
      <tr><td style="padding:4px 10px;color:#666;width:110px;">Name</td><td style="padding:4px 10px;">${escapeHtml(c.name)}</td></tr>
      <tr><td style="padding:4px 10px;color:#666;">Email</td><td style="padding:4px 10px;"><a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></td></tr>
      ${c.company ? `<tr><td style="padding:4px 10px;color:#666;">Company</td><td style="padding:4px 10px;">${escapeHtml(c.company)}</td></tr>` : ""}
      <tr><td style="padding:4px 10px;color:#666;">Country</td><td style="padding:4px 10px;">${escapeHtml(c.country)}</td></tr>
      ${c.sport ? `<tr><td style="padding:4px 10px;color:#666;">Sport</td><td style="padding:4px 10px;">${escapeHtml(c.sport)}</td></tr>` : ""}
      ${c.totalPlayers ? `<tr><td style="padding:4px 10px;color:#666;">Total players</td><td style="padding:4px 10px;">${escapeHtml(String(c.totalPlayers))}</td></tr>` : ""}
      ${c.phone ? `<tr><td style="padding:4px 10px;color:#666;">Phone</td><td style="padding:4px 10px;">${escapeHtml(c.phone)}</td></tr>` : ""}
      ${c.postalCode ? `<tr><td style="padding:4px 10px;color:#666;">Postal code</td><td style="padding:4px 10px;">${escapeHtml(c.postalCode)}</td></tr>` : ""}
      ${c.targetDate ? `<tr><td style="padding:4px 10px;color:#666;">Target in-hand date</td><td style="padding:4px 10px;">${escapeHtml(c.targetDate)}</td></tr>` : ""}
    </table>
    <table style="border-collapse:collapse;width:100%;font-size:14px;">
      <thead>
        <tr style="background:#f5f5f4;text-align:left;">
          <th style="padding:8px 10px;">Product</th>
          <th style="padding:8px 10px;">Sizes</th>
          <th style="padding:8px 10px;text-align:right;">Qty</th>
        </tr>
      </thead>
      <tbody>${inquiry.items.map(itemRow).join("")}</tbody>
      <tfoot>
        <tr><td colspan="2" style="padding:8px 10px;text-align:right;font-weight:700;">Total</td>
        <td style="padding:8px 10px;text-align:right;font-weight:700;">${totalQty}</td></tr>
      </tfoot>
    </table>
    ${c.notes ? `<div style="margin-top:16px;padding:12px;background:#f5f5f4;border-radius:8px;"><strong>Customer notes:</strong><br>${escapeHtml(c.notes).replace(/\n/g, "<br>")}</div>` : ""}
    ${(c.uploads ?? []).length ? `<div style="margin-top:16px;padding:12px;background:#f5f5f4;border-radius:8px;"><strong>Uploaded files:</strong><br>${(c.uploads ?? [])
      .map(
        (u) =>
          `${escapeHtml(u.name)} (${Math.max(1, Math.round(u.size / 1024))} KB) — ${escapeHtml(u.path)}`,
      )
      .join("<br>")}</div>` : ""}
    <p style="margin-top:24px;font-size:12px;color:#888;">
      Manage in admin: <a href="https://www.oemteamwears.com/admin">https://www.oemteamwears.com/admin</a>
    </p>
  </div>`;
}

/**
 * Send the inquiry notification through Resend. Returns true when the API
 * accepted the message; failures are logged and never block the inquiry.
 */
export async function sendInquiryNotification(inquiry: Inquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[email] RESEND_API_KEY is not set; notification skipped");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: NOTIFY_FROM,
        to: [NOTIFY_TO],
        reply_to: inquiry.contact.email,
        subject: `New inquiry ${inquiry.ref} — ${inquiry.contact.name} (${inquiry.contact.country})`,
        html: buildInquiryEmailHtml(inquiry),
      }),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("[email] Resend error", response.status, body);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[email] send failed", error);
    return false;
  }
}
