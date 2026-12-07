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
