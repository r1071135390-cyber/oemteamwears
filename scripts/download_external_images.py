"""Download external CDN images into local gallery and rewrite products.json.

- Fetches full-size image (URL without !300x300 suffix); falls back to the
  300x300 thumbnail when the full-size request fails.
- Rewrites image / images / colorways / details fields to local paths.
"""
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JSON_PATH = ROOT / "data" / "products.json"
GALLERY = ROOT / "public" / "images" / "products" / "gallery"
GALLERY.mkdir(parents=True, exist_ok=True)

data = json.loads(JSON_PATH.read_text(encoding="utf-8"))


def external_urls():
    urls = set()
    for p in data["products"]:
        if "faimallusr" in str(p.get("image") or ""):
            urls.add(p["image"])
        for key in ("images", "colorways", "details"):
            for item in p.get(key) or []:
                if "faimallusr" in item:
                    urls.add(item)
    return urls


def download(url: str) -> str | None:
    base = url.split("!")[0]
    name = base.rsplit("/", 1)[-1] + ".jpg"
    out = GALLERY / name
    if out.exists() and out.stat().st_size > 0:
        return name
    for candidate in (base, base + "!300x300.jpg"):
        r = subprocess.run(
            ["curl.exe", "-sSL", "--max-time", "30",
             "-x", "http://127.0.0.1:7890", "-o", str(out), candidate],
            capture_output=True,
        )
        if r.returncode == 0 and out.exists() and out.stat().st_size > 1000:
            return name
        time.sleep(0.5)
    return None


urls = external_urls()
print(f"external urls to fetch: {len(urls)}")
failed = []
mapping: dict[str, str] = {}
for i, url in enumerate(sorted(urls), 1):
    local = download(url)
    if local:
        mapping[url] = "/images/products/gallery/" + local
    else:
        failed.append(url)
    if i % 20 == 0:
        print(f"  {i}/{len(urls)}")

if failed:
    print("FAILED downloads:")
    for u in failed:
        print("  " + u)
    sys.exit(1)

def rewrite(value):
    if isinstance(value, str) and value in mapping:
        return mapping[value]
    return value

for p in data["products"]:
    for key in ("image", "url"):
        if key in p:
            p[key] = rewrite(p[key])
    for key in ("images", "colorways", "details"):
        p[key] = [rewrite(v) for v in (p.get(key) or [])] or None
    # keep None when the list was absent/empty originally
    for key in ("images", "colorways", "details"):
        if not p[key]:
            p[key] = None if key not in ("image", "url") else p[key]

JSON_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
leftover = len(external_urls())
print(f"downloaded: {len(mapping)}, leftover external refs: {leftover}")
