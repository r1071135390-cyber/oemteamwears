"""Replace external CDN cover images with the first local gallery image."""
import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "data" / "products.json"
data = json.loads(path.read_text(encoding="utf-8"))

swapped = 0
still_external = []
for p in data["products"]:
    if not str(p.get("image") or "").startswith("http"):
        continue
    gallery = p.get("images") or []
    if gallery:
        p["image"] = gallery[0]
        swapped += 1
    else:
        still_external.append(p["id"])

# id 1160: cover downloaded into local gallery by hand
for p in data["products"]:
    if p["id"] == "1160" and str(p.get("image") or "").startswith("http"):
        p["image"] = "/images/products/gallery/ABUIABACGAAg6Nr-rwYouMe58wQwmwU46Ac.jpg"
        swapped += 1
        still_external.remove("1160")

path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"swapped: {swapped}")
print(f"still external (no local gallery): {still_external}")
