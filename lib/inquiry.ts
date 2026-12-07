/**
 * Shared inquiry / quote / proforma-invoice types and helpers.
 * Used by both client components and server routes.
 */

/** One-name/number personalization attached to an inquiry item. */
export type InquiryPersonalization = {
  name?: string;
  number?: string;
  /** Font id from the lib/font-names library (e.g. "anton"). */
  nameFont: string;
  numberFont: string;
  /** Hex color, e.g. "#FFFFFF". */
  fillColor: string;
  /** Hex color, or null when no outline is requested. */
  outlineColor?: string | null;
  /** Outline width in px (0-4). */
  outlineWidth?: number;
};

/** One structured roster row attached to an inquiry item. */
export type RosterEntry = {
  name: string;
  number: string;
  size: string;
};

export type InquiryItem = {
  slug: string;
  id: string;
  /** Customer-facing style number; absent in items saved before it existed. */
  styleCode?: string;
  nameEn: string;
  image: string;
  categorySlug: string;
  categoryName: string;
  sizes: { size: string; qty: number }[];
  /** Selected colorway/detail image paths (local gallery or CDN). */
  colors?: string[];
  note?: string;
  personalization?: InquiryPersonalization;
  roster?: RosterEntry[];
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{3,7}$/;

function cleanString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Whitelist-validate a client-supplied personalization object. Any
 * invalid field discards the whole object — validation must never
 * fail the request.
 */
export function sanitizePersonalization(
  value: unknown,
): InquiryPersonalization | undefined {
  if (!value || typeof value !== "object") return undefined;
  const v = value as Record<string, unknown>;
  const nameFont = cleanString(v.nameFont, 40);
  const numberFont = cleanString(v.numberFont, 40);
  const fillColor = cleanString(v.fillColor, 8);
  if (!nameFont || !numberFont || !HEX_COLOR_RE.test(fillColor)) return undefined;

  const name = cleanString(v.name, 15) || undefined;
  const number = cleanString(v.number, 2) || undefined;

  let outlineColor: string | null = null;
  if (v.outlineColor !== undefined && v.outlineColor !== null) {
    const outline = cleanString(v.outlineColor, 8);
    if (!HEX_COLOR_RE.test(outline)) return undefined;
    outlineColor = outline;
  }

  let outlineWidth: number | undefined;
  if (v.outlineWidth !== undefined) {
    const width = Number(v.outlineWidth);
    if (!Number.isFinite(width) || width < 0 || width > 4) return undefined;
    outlineWidth = Math.round(width);
  }

  return { name, number, nameFont, numberFont, fillColor, outlineColor, outlineWidth };
}

/**
 * Whitelist-validate a client-supplied roster: max 30 rows, name ≤20,
 * number ≤2, size ≤4 chars after trim. Rows without a name or number
 * are dropped; invalid input discards the whole roster.
 */
export function sanitizeRoster(value: unknown): RosterEntry[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const rows: RosterEntry[] = [];
  for (const raw of value.slice(0, 30)) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    const name = cleanString(r.name, 20);
    const number = cleanString(r.number, 2);
    const size = cleanString(r.size, 4);
    if (!name && !number) continue;
    rows.push({ name, number, size });
  }
  return rows.length ? rows : undefined;
}

/** File uploaded to Supabase Storage and attached to an inquiry. */
export type InquiryUpload = {
  name: string;
  /** Storage path, e.g. "inquiry-uploads/<uuid>/roster.csv". */
  path: string;
  size: number;
};

export type InquiryContact = {
  name: string;
  email: string;
  company?: string;
  country: string;
  phone?: string;
  notes?: string;
  /** Primary sport for the order (e.g. "Basketball", "Soccer"). */
  sport?: string;
  /** Total number of players on the roster (optional). */
  totalPlayers?: number;
  /** Delivery address postal code (optional). */
  postalCode?: string;
  /** Customer's target in-hand date (optional, ISO yyyy-mm-dd). */
  targetDate?: string;
  /** Roster / artwork files uploaded with the inquiry (optional). */
  uploads?: InquiryUpload[];
};

export type QuoteLine = {
  slug: string;
  id: string;
  nameEn: string;
  qty: number;
  /** Unit price in USD. */
  unitPrice: number;
};

export type Quote = {
  lines: QuoteLine[];
  currency: "USD";
  subtotal: number;
  shipping: number;
  total: number;
  note?: string;
  paymentTerms?: string;
  piNumber: string;
};

export type InquiryStatus = "pending" | "quoted" | "paid";

export type Inquiry = {
  id: string;
  /** Unguessable public token, doubles as the /quote/[ref] URL. */
  ref: string;
  contact: InquiryContact;
  items: InquiryItem[];
  status: InquiryStatus;
  quote?: Quote;
  stripeSessionId?: string;
  createdAt: string;
  quotedAt?: string;
  paidAt?: string;
};

export function itemQty(item: InquiryItem): number {
  return item.sizes.reduce((sum, s) => sum + (s.qty > 0 ? s.qty : 0), 0);
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomToken(length: number): string {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
  }
  return out;
}

/** e.g. INQ-261115-K7M3P2QX — the random tail keeps quote URLs unguessable. */
export function generateRef(now = new Date()): string {
  const yy = String(now.getFullYear() % 100).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `INQ-${yy}${mm}${dd}-${randomToken(8)}`;
}

/** e.g. PI-2611-K7M3P2 */
export function generatePiNumber(now = new Date()): string {
  const yy = String(now.getFullYear() % 100).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return `PI-${yy}${mm}-${randomToken(6)}`;
}
