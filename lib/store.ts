/**
 * Server-side storage for inquiries.
 *
 * - If Supabase env vars are set, uses the Supabase REST API (PostgREST)
 *   with the service-role key — no SDK dependency.
 * - Otherwise falls back to a local JSON file (.data/inquiries.json) so the
 *   flow can be tested locally before Supabase is configured.
 */

import { promises as fs } from "fs";
import path from "path";
import type { Inquiry } from "./inquiry";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const TABLE = "inquiries";

const DATA_FILE = path.join(process.cwd(), ".data", "inquiries.json");

/**
 * Cloudflare Workers has no writable filesystem. The local JSON fallback
 * only works in a real Node environment; on Workers the Supabase env vars
 * are required.
 */
function isCloudflareWorkers(): boolean {
  return (
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers"
  );
}

const NO_FILE_STORAGE_MSG =
  "Local file storage is not available on Cloudflare Workers. " +
  "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.";

type DbRow = {
  id: string;
  ref: string;
  contact: Inquiry["contact"];
  items: Inquiry["items"];
  status: Inquiry["status"];
  quote: Inquiry["quote"] | null;
  stripe_session_id: string | null;
  created_at: string;
  quoted_at: string | null;
  paid_at: string | null;
};

function rowToInquiry(row: DbRow): Inquiry {
  return {
    id: row.id,
    ref: row.ref,
    contact: row.contact,
    items: row.items,
    status: row.status,
    quote: row.quote ?? undefined,
    stripeSessionId: row.stripe_session_id ?? undefined,
    createdAt: row.created_at,
    quotedAt: row.quoted_at ?? undefined,
    paidAt: row.paid_at ?? undefined,
  };
}

function inquiryToRow(inquiry: Inquiry): DbRow {
  return {
    id: inquiry.id,
    ref: inquiry.ref,
    contact: inquiry.contact,
    items: inquiry.items,
    status: inquiry.status,
    quote: inquiry.quote ?? null,
    stripe_session_id: inquiry.stripeSessionId ?? null,
    created_at: inquiry.createdAt,
    quoted_at: inquiry.quotedAt ?? null,
    paid_at: inquiry.paidAt ?? null,
  };
}

function supabaseHeaders(): HeadersInit {
  return {
    apikey: SUPABASE_KEY as string,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  };
}

async function fileRead(): Promise<Inquiry[]> {
  if (isCloudflareWorkers()) throw new Error(NO_FILE_STORAGE_MSG);
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

async function fileWrite(list: Inquiry[]): Promise<void> {
  if (isCloudflareWorkers()) throw new Error(NO_FILE_STORAGE_MSG);
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
}

export async function listInquiries(): Promise<Inquiry[]> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&order=created_at.desc`,
      { headers: supabaseHeaders(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`Supabase list failed: ${res.status}`);
    return ((await res.json()) as DbRow[]).map(rowToInquiry);
  }
  const list = await fileRead();
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getInquiryById(id: string): Promise<Inquiry | undefined> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&id=eq.${id}`,
      { headers: supabaseHeaders(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`Supabase get failed: ${res.status}`);
    const rows = (await res.json()) as DbRow[];
    return rows[0] ? rowToInquiry(rows[0]) : undefined;
  }
  const list = await fileRead();
  return list.find((i) => i.id === id);
}

export async function getInquiryByRef(
  ref: string,
): Promise<Inquiry | undefined> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&ref=eq.${encodeURIComponent(ref)}`,
      { headers: supabaseHeaders(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`Supabase get failed: ${res.status}`);
    const rows = (await res.json()) as DbRow[];
    return rows[0] ? rowToInquiry(rows[0]) : undefined;
  }
  const list = await fileRead();
  return list.find((i) => i.ref === ref);
}

export async function createInquiry(inquiry: Inquiry): Promise<void> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: supabaseHeaders(),
      body: JSON.stringify(inquiryToRow(inquiry)),
    });
    if (!res.ok) throw new Error(`Supabase insert failed: ${res.status}`);
    return;
  }
  const list = await fileRead();
  list.push(inquiry);
  await fileWrite(list);
}

export async function updateInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, "status" | "quote" | "stripeSessionId" | "quotedAt" | "paidAt">>,
): Promise<void> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const body: Record<string, unknown> = {};
    if (patch.status !== undefined) body.status = patch.status;
    if (patch.quote !== undefined) body.quote = patch.quote;
    if (patch.stripeSessionId !== undefined)
      body.stripe_session_id = patch.stripeSessionId;
    if (patch.quotedAt !== undefined) body.quoted_at = patch.quotedAt;
    if (patch.paidAt !== undefined) body.paid_at = patch.paidAt;
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?id=eq.${id}`,
      { method: "PATCH", headers: supabaseHeaders(), body: JSON.stringify(body) },
    );
    if (!res.ok) throw new Error(`Supabase update failed: ${res.status}`);
    return;
  }
  const list = await fileRead();
  const index = list.findIndex((i) => i.id === id);
  if (index === -1) throw new Error("Inquiry not found");
  list[index] = { ...list[index], ...patch };
  await fileWrite(list);
}
