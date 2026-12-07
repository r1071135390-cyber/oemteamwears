"""Identify duplicate styleCode product pages (P2 T3 — conservative pass).

Replicates styleCodeOf() from lib/naming.ts:
  labelCode if present, else first CODE_PATTERN match on the cleaned title,
  else the internal product id.

Groups products that share the same customer-facing style code and writes a
decision report. This script does NOT modify any data — merging / noindex /
301 decisions are left to the business owner (per the SEO plan: never batch
noindex without GSC data).

Usage: python scripts/find_duplicate_styles.py
Output: reports/duplicate-stylecodes.md
"""

import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
REPORTS = ROOT / "reports"

products = json.loads((DATA / "products.json").read_text(encoding="utf-8"))["products"]
taxonomy = json.loads((DATA / "product-taxonomy.json").read_text(encoding="utf-8"))["products"]

ZH_TO_SLUG = {
    "篮球系列": "basketball",
    "足球系列": "soccer",
    "排球系列": "volleyball",
    "羽毛球系列": "badminton",
    "乒乓球系列": "table-tennis",
    "乒羽网系列": "racket-sports",
    "健跑系列": "running",
    "田径系列": "track-field",
    "运动休闲": "sportswear",
    "赛艇系列": "rowing",
    "亲子系列": "family",
}

NOISE_TAIL = r"[-–—]\s*(老款|新款)?(来货|报货|断码|断货|缺码|应推|当天|今天|后天).*"
PARENS = r"[（(][^）)]*[）)]"
EMOJI_AND_SYMBOLS = r"[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u2B50\u26BD\u26BE\uFF08\uFF09]"

CODE_PATTERN = re.compile(
    r"(?<![A-Za-z0-9])(\d{2,3}-\d{2,3}|\d{2,5}[A-Za-z]?#?|[A-Za-z]{1,3}\d{2,5}[A-Za-z]?)(?![\d人版])"
)


def clean_title(raw: str) -> str:
    text = re.sub(PARENS, " ", raw)
    text = re.sub(NOISE_TAIL, " ", text)
    text = re.sub(r"(^|[\s-])旧款?(?=[\u4e00-\u9fff])", r"\1", text)
    text = re.sub(EMOJI_AND_SYMBOLS, " ", text)
    return re.sub(r"\s+", " ", text).strip()


def style_code_of(item: dict) -> str:
    label = item.get("labelCode")
    if label:
        return label
    m = CODE_PATTERN.search(clean_title(item.get("name", "")))
    return m.group(1).rstrip("#") if m else item["id"]


def category_slug(item: dict) -> str:
    primary = next(
        (zh for zh in item.get("categories", []) if zh in ZH_TO_SLUG),
        item.get("categories", ["sportswear"])[0],
    )
    slug = ZH_TO_SLUG.get(primary, "sportswear")
    if slug == "racket-sports":
        name = item.get("name", "")
        if re.search(r"国羽|羽毛球(?!网球)", name):
            return "badminton"
        if re.search(r"乒乓球服|兵乓", name):
            return "table-tennis"
    return slug


groups = defaultdict(list)
for item in products:
    code = style_code_of(item)
    groups[code].append(item)

duplicates = {code: items for code, items in groups.items() if len(items) > 1}

lines = [
    "# Duplicate styleCode pages — decision report (P2 T3)",
    "",
    f"Generated from `data/products.json` — {len(products)} products, "
    f"{len(duplicates)} style codes shared by more than one product page.",
    "",
    "> Read-only report. No redirects, noindex flags or merges were applied.",
    "> Per the SEO plan, any action here needs GSC impression/click data first.",
    "",
    "| Style code | Pages | Products (id / slug / sport) |",
    "|---|---|---|",
]

for code, items in sorted(
    duplicates.items(), key=lambda kv: -len(kv[1])
):
    cells = []
    for item in items:
        rec = taxonomy.get(item["id"], {})
        sport = rec.get("sportSlug") or category_slug(item)
        slug = f"{category_slug(item)}-{item['id']}"
        cells.append(
            f"{item['id']} · `{slug}` · {item.get('name', '')[:40]} · {sport}"
        )
    lines.append(
        f"| {code} | {len(items)} | " + "<br>".join(cells) + " |"
    )

REPORTS.mkdir(exist_ok=True)
out = REPORTS / "duplicate-stylecodes.md"
out.write_text("\n".join(lines), encoding="utf-8")

total_pages = sum(len(v) for v in duplicates.values())
print(f"duplicate style codes: {len(duplicates)}")
print(f"product pages involved: {total_pages}")
print(f"report written to {out}")
