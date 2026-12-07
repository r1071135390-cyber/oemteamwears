"""Assign sub-numbers to duplicate styleCode product pages (user decision).

Products sharing the same customer-facing style code keep their own URL but
get a unique display code: the first member (by ascending numeric id) keeps
the base code and every later member becomes "{code}-2", "{code}-3", ...

Outputs:
  data/style-code-overrides.json   { productId: newStyleCode }  (consumed by lib/data.ts)
  data/product-taxonomy.json.bak-substyle  (backup before in-place edits)
  Updated nameEn / seoTitle in product-taxonomy.json for every overridden
  product ("- Style {code}" / "- {code}" gain the sub-number).

Idempotent: group membership is always computed from the raw title logic
(never from already-suffixed values), and the taxonomy regex refuses to
append a second suffix.

Usage: python scripts/subnumber_duplicate_styles.py
"""

import json
import re
import shutil
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

products = json.loads((DATA / "products.json").read_text(encoding="utf-8"))["products"]
taxonomy_doc = json.loads((DATA / "product-taxonomy.json").read_text(encoding="utf-8"))
taxonomy = taxonomy_doc["products"]

NOISE_TAIL = re.compile(r"[-\u2013\u2014]\s*(\u8001\u6b3e|\u65b0\u6b3e)?(\u6765\u8d27|\u62a5\u8d27|\u65ad\u7801|\u65ad\u8d27|\u7f3a\u7801|\u5e94\u63a8|\u5f53\u5929|\u4eca\u5929|\u540e\u5929).*")
PARENS = re.compile(r"[\uff08(][^\uff09)]*[\uff09)]")
EMOJI = re.compile(r"[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u2B50\u26BD\u26BE\uFF08\uFF09]")
CODE_PATTERN = re.compile(
    r"(?<![A-Za-z0-9])(\d{2,3}-\d{2,3}|\d{2,5}[A-Za-z]?#?|[A-Za-z]{1,3}\d{2,5}[A-Za-z]?)(?![\d\u4eba\u7248])"
)


def clean_title(raw: str) -> str:
    text = PARENS.sub(" ", raw)
    text = NOISE_TAIL.sub(" ", text)
    text = re.sub(r"(^|[\s-])\u65e7\u6b3e?(?=[\u4e00-\u9fff])", r"\1", text)
    text = EMOJI.sub(" ", text)
    return re.sub(r"\s+", " ", text).strip()


def style_code_of(item: dict) -> str:
    label = item.get("labelCode")
    if label:
        return label
    m = CODE_PATTERN.search(clean_title(item.get("name", "")))
    return m.group(1).rstrip("#") if m else item["id"]


# --- 1. group by computed style code -------------------------------------
groups: dict[str, list[dict]] = defaultdict(list)
for item in products:
    groups[style_code_of(item)].append(item)

duplicates = {code: items for code, items in groups.items() if len(items) > 1}

# --- 2. assign sub-numbers ------------------------------------------------
overrides: dict[str, str] = {}
for code, items in sorted(duplicates.items()):
    ordered = sorted(items, key=lambda it: int(it["id"]))
    for index, item in enumerate(ordered):
        if index == 0:
            continue  # keeps the base code
        overrides[item["id"]] = f"{code}-{index + 1}"

(DATA / "style-code-overrides.json").write_text(
    json.dumps(overrides, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8",
)

# --- 3. rewrite taxonomy nameEn / seoTitle --------------------------------
backup = DATA / "product-taxonomy.json.bak-substyle"
if not backup.exists():
    shutil.copyfile(DATA / "product-taxonomy.json", backup)

def rewrite(text: str, old: str, new: str) -> str:
    """Replace "{old}" only where it follows "Style " / "- " markers and is
    not already sub-numbered. Returns text unchanged when nothing matches."""
    pattern = re.compile(
        r"(?P<pre>(?<=Style )" + re.escape(old)
        + r"|(?<=[-\u2013\u2014] )" + re.escape(old) + r")(?!\d)(?!-\d)"
    )
    return pattern.sub(new, text)

changed_names = 0
changed_titles = 0
missed = []
for pid, new_code in overrides.items():
    rec = taxonomy.get(pid)
    if not rec:
        missed.append(pid)
        continue
    # Recover the original base code from the override value ("{base}-{n}").
    base_match = re.match(r"^(.*?)-\d+$", new_code)
    old_code = base_match.group(1) if base_match else new_code
    new_name = rewrite(rec.get("nameEn") or "", old_code, new_code)
    new_title = rewrite(rec.get("seoTitle") or "", old_code, new_code)
    if new_name != rec.get("nameEn"):
        changed_names += 1
    if new_title != rec.get("seoTitle"):
        changed_titles += 1
    rec["nameEn"] = new_name
    rec["seoTitle"] = new_title

(DATA / "product-taxonomy.json").write_text(
    json.dumps(taxonomy_doc, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8",
)

# --- 4. sanity checks ------------------------------------------------------
still_dup = 0
new_codes = defaultdict(list)
for item in products:
    new_codes[overrides.get(item["id"], style_code_of(item))].append(item["id"])
still_dup = sum(1 for v in new_codes.values() if len(v) > 1)

print(f"duplicate groups processed: {len(duplicates)}")
print(f"pages given a sub-number:   {len(overrides)}")
print(f"taxonomy nameEn updated:    {changed_names}")
print(f"taxonomy seoTitle updated:  {changed_titles}")
print(f"override ids missing in taxonomy: {missed or 'none'}")
print(f"remaining display-code duplicates (should be 0): {still_dup}")
sample = list(overrides.items())[:5]
for pid, code in sample:
    rec = taxonomy.get(pid, {})
    print(f"  e.g. {pid}: {code} | {rec.get('nameEn')}")
