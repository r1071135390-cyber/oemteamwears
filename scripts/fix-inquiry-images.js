// One-off: rewrite legacy local image paths in stored inquiry items to the
// current CDN image URLs from products.json.
const SUPABASE_URL = "https://akcjwfoarbxjmcoyqiya.supabase.co/rest/v1";
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const HEADERS = {
  apikey: KEY,
  Authorization: `Bearer ${KEY}`,
  "Content-Type": "application/json",
  "User-Agent": "oem-teamwear-ops/1.0",
};

const products = require("../data/products.json").products;
const byId = new Map(products.map((p) => [p.id, p.image]));

// Route fetch through the local proxy (undici ignores HTTP_PROXY env vars).
const { ProxyAgent, setGlobalDispatcher } = require("undici");
if (process.env.HTTPS_PROXY || process.env.HTTP_PROXY) {
  setGlobalDispatcher(new ProxyAgent(process.env.HTTPS_PROXY || process.env.HTTP_PROXY));
}

(async () => {
  const res = await fetch(`${SUPABASE_URL}/inquiries?select=id,items`, { headers: HEADERS });
  const rows = await res.json();
  let patched = 0;
  for (const row of rows) {
    let changed = false;
    const items = (row.items || []).map((item) => {
      if (item.image && item.image.startsWith("/")) {
        const fixed = byId.get(String(item.id));
        if (fixed) {
          changed = true;
          return { ...item, image: fixed };
        }
      }
      return item;
    });
    if (!changed) continue;
    const patch = await fetch(
      `${SUPABASE_URL}/inquiries?id=eq.${row.id}`,
      { method: "PATCH", headers: { ...HEADERS, Prefer: "return=minimal" }, body: JSON.stringify({ items }) },
    );
    console.log(row.id, "->", patch.status);
    if (patch.ok) patched++;
  }
  console.log("patched rows:", patched, "/", rows.length);
})();
