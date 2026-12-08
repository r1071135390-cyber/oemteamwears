import { NextResponse } from "next/server";

/**
 * File upload endpoint for optional roster / artwork attachments.
 * Files go to a private Supabase Storage bucket; the returned storage path
 * is later attached to the inquiry payload (POST /api/inquiries).
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = "inquiry-uploads";
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = /\.(csv|xlsx?|pdf|png|jpe?g|webp)$/i;

let bucketReady: Promise<boolean> | null = null;

/**
 * Best-effort limit on stored files: at most 30 uploads per IP address per
 * 10 minutes. The form accepts 10 files, so real visitors stay far below it.
 * The counter lives in the running Worker instance only, so it resets when
 * Cloudflare starts a new instance; strict limiting needs a WAF rate-limit
 * rule in the Cloudflare dashboard.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_UPLOADS_PER_WINDOW = 30;
const MAX_TRACKED_IPS = 10_000;
const uploadCounts = new Map<string, { count: number; resetAt: number }>();

function overLimit(ip: string): boolean {
  const now = Date.now();
  let entry = uploadCounts.get(ip);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + WINDOW_MS };
    uploadCounts.set(ip, entry);
  }
  entry.count += 1;
  if (uploadCounts.size > MAX_TRACKED_IPS) {
    for (const [key, value] of uploadCounts) {
      if (value.resetAt <= now) uploadCounts.delete(key);
    }
    // A flood from many addresses must not grow the table without bound.
    if (uploadCounts.size > MAX_TRACKED_IPS) uploadCounts.clear();
  }
  return entry.count > MAX_UPLOADS_PER_WINDOW;
}

/**
 * Browsers always send an Origin or Referer header with a same-origin POST;
 * scripts that call this endpoint directly usually send neither.
 */
function comesFromSite(request: Request): boolean {
  const host = request.headers.get("host");
  if (!host) return false;
  for (const value of [request.headers.get("origin"), request.headers.get("referer")]) {
    if (!value) continue;
    try {
      if (new URL(value).host === host) return true;
    } catch {
      // Not a valid URL: ignore this header.
    }
  }
  return false;
}

function authHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_KEY as string,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    ...extra,
  };
}

/** Lazily create the private storage bucket; safe to call concurrently. */
function ensureBucket(): Promise<boolean> {
  if (!bucketReady) {
    bucketReady = (async () => {
      const get = await fetch(
        `${SUPABASE_URL}/storage/v1/bucket/${BUCKET}`,
        { headers: authHeaders(), cache: "no-store" },
      );
      if (get.ok) return true;
      const create = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name: BUCKET, public: false }),
      });
      if (!create.ok) {
        console.error("[uploads] bucket create failed", create.status);
        return false;
      }
      return true;
    })();
  }
  return bucketReady;
}

export async function POST(request: Request) {
  // Checked before the request body is read, so rejected requests cost little.
  if (!comesFromSite(request)) {
    return NextResponse.json(
      { error: "Upload rejected. Reload the page and try again." },
      { status: 403 },
    );
  }
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (overLimit(ip)) {
    return NextResponse.json(
      { error: "Too many uploads. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return NextResponse.json(
      { error: "Uploads are not configured." },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: `${file.name} is larger than 5 MB.` },
      { status: 400 },
    );
  }

  const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  if (!ALLOWED.test(safeName)) {
    return NextResponse.json(
      { error: `${file.name}: unsupported file type. Use CSV, Excel, PDF or images.` },
      { status: 400 },
    );
  }

  if (!(await ensureBucket())) {
    return NextResponse.json(
      { error: "Upload storage is unavailable. Please try again later." },
      { status: 500 },
    );
  }

  const path = `${crypto.randomUUID()}/${safeName}`;
  const bytes = await file.arrayBuffer();
  const res = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path.split("/").map(encodeURIComponent).join("/")}`,
    {
      method: "POST",
      headers: authHeaders({
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "true",
      }),
      body: bytes,
    },
  );

  if (!res.ok) {
    console.error("[uploads] storage upload failed", res.status, safeName);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    name: file.name.slice(0, 120),
    path: `${BUCKET}/${path}`,
    size: file.size,
  });
}
