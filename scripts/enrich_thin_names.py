"""Second pass over product names: enrich the names that are still generic.

differentiate_product_names.py left ~400 products with a bare
"Custom {Sport} {Garment} – Style X" name, although the supplier's Chinese
title in data/products.json carries real attributes it did not look for
(abbreviated home/away, gradient, layered look, commemorative edition,
men's & women's, top-only, league, American style...).

This pass only adds attributes that are literally written in the supplier
title. Nothing is guessed from images; no fabric composition is added.
Season style codes ("22-23-13") are kept as they are.

It also rewrites seoTitle / metaDescription / keyword for every Confirmed
product from its final name, so titles follow one format:
  "{nameEn} – Style {code} | OEM Teamwear"

Usage: python scripts/enrich_thin_names.py [--dry-run]
Backup: data/product-taxonomy.json.bak-enrich (written on the first real run)
"""

import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from differentiate_product_names import DATA, MAX_BASE, SPORTS, TAXONOMY, clean_title

# (regex on the cleaned supplier title, English modifier)
MOD_RULES = [
    (r"二客", "Second Away"),
    (r"三客", "Third Away"),
    (r"(?<![一二三])主(?=足球服|篮球服|排球服|球衣|场)", "Home"),
    (r"(?<![一二三])客(?=足球服|篮球服|排球服|球衣|场)", "Away"),
    (r"纪念版", "Commemorative Edition"),
    (r"特别版", "Special Edition"),
    (r"胶囊版", "Capsule Edition"),
    (r"联名款", "Collaboration Edition"),
    (r"光版|光板", "Blank"),
    (r"双面穿|双面上衣", "Reversible"),
    (r"渐变", "Gradient"),
    (r"纯色", "Solid Color"),
    (r"小方格|方格|魔方格", "Check Pattern"),
    (r"斑马纹", "Zebra Stripe"),
    (r"虎口痕纹", "Tiger Stripe"),
    (r"假两件", "Layered Look"),
    (r"美式", "American Style"),
    (r"宽松版", "Loose Fit"),
    (r"经典款", "Classic"),
    (r"复古", "Retro"),
    (r"联赛", "League"),
    (r"提花", "Jacquard"),
    (r"网眼", "Mesh"),
    (r"圆领", "Crew Neck"),
    (r"防风", "Windproof"),
    (r"欧码", "European Sizing"),
    (r"男女款", "Men's & Women's"),
    (r"单上衣", "Top Only"),
    (r"点胶", "Gripped Sole"),
    (r"毛巾底", "Terry Sole"),
    (r"防滑", "Non-Slip"),
    (r"加厚", "Cushioned"),
]

# lowest priority first: dropped when the name would exceed MAX_BASE
DROP_ORDER = [
    "American Style",
    "League",
    "Classic",
    "Retro",
    "Jacquard",
    "Mesh",
    "Crew Neck",
    "Top Only",
    "European Sizing",
    "Check Pattern",
    "Gradient",
    "Windproof",
    "Men's & Women's",
    "Gripped Sole",
    "Terry Sole",
    "Non-Slip",
    "Cushioned",
]

# words that only say who the garment is for, not what it is
AUDIENCE = {"Youth & Adult", "Women's", "Adult", "Youth", "Men's & Women's"}
SPORT_WORDS = sorted(SPORTS, key=len, reverse=True)
# multi-word attributes that must stay together when a name is split into mods
MULTIWORD_MODS = sorted(
    {en for _, en in MOD_RULES}
    | {
        "Long Sleeve", "Short Sleeve", "Half-Zip", "Full-Zip", "Double Pocket",
        "Single Pocket", "Slim Fit", "Home & Away", "Youth & Adult", "Fleece-Lined",
        "Quick-Dry", "Over-Calf", "Racerback Tank Top", "5-Piece Compression Set",
    },
    key=len,
    reverse=True,
)
# garments an attribute only makes sense on
TOP_ONLY_OK = {"Jersey", "Cheerleading Jersey", "Top", "Shooting Shirt", "Referee Jersey"}
BOTTOMS = {"Pants", "Shorts", "Skirt", "Long Pants", "3/4 Length Pants", "Knee-Length Pants"}
# garment names the first pass produces (longest first)
GARMENTS = sorted(
    TOP_ONLY_OK | BOTTOMS | {
        "Shirt", "Set", "Dress", "Windbreaker", "Jacket", "Polo Shirt", "Sweatshirt",
        "Hoodie", "T-Shirt", "Tank Top", "Sleeveless Jersey", "Compression Top",
        "Compression Tank Top", "Compression Pants", "Compression Set",
        "5-Piece Compression Set", "Goalkeeper Jersey", "Goalkeeper Set",
        "Goalkeeper Shorts", "Goalkeeper Pants", "Referee Set", "Referee Shorts",
        "Referee Pants", "Hooded Jacket", "Hooded Windbreaker", "Training Top",
        "Training Jersey", "Dress with Leggings", "Socks",
    },
    key=len,
    reverse=True,
)


def join_mods(tokens: list[str]) -> list[str]:
    mods, i = [], 0
    while i < len(tokens):
        hit = next((m for m in MULTIWORD_MODS if tokens[i : i + m.count(" ") + 1] == m.split(" ")), None)
        if hit:
            mods.append(hit)
            i += hit.count(" ") + 1
        else:
            mods.append(tokens[i])
            i += 1
    return mods


def split_base(base: str):
    """'Arsenal Style Home Soccer Jersey' -> (team, mods, sport, garment)."""
    team = None
    m = re.match(r"((?:(?!American Style ).)+?) Style (.+)$", base)
    if m:
        team, base = m.group(1), m.group(2)
    tokens = base.split(" ")
    for sport in SPORT_WORDS:
        words = sport.split(" ")
        for i in range(len(tokens) - len(words) + 1):
            if tokens[i : i + len(words)] == words:
                return team, join_mods(tokens[:i]), sport, " ".join(tokens[i + len(words) :])
    # no sport word: locate the garment at the end of the name instead
    for n in range(len(tokens), 0, -1):
        if " ".join(tokens[-n:]) in GARMENTS:
            return team, join_mods(tokens[:-n]), None, " ".join(tokens[-n:])
    return team, join_mods(tokens), None, ""


def garment_fix(zh: str, garment: str) -> str:
    if "连衣裙" in zh:
        return "Dress with Leggings" if "打底裤" in zh else "Dress"
    if "风壳" in zh or "风衣" in zh:
        return "Windbreaker"
    return garment


def new_base(zh_raw: str, current: str) -> str | None:
    """current = nameEn without 'Custom '. Returns the new full base or None."""
    zh = clean_title(zh_raw)
    team, mods, sport, garment = split_base(current)
    if not garment:
        return None
    fixed = garment_fix(zh, garment)
    top = garment in TOP_ONLY_OK or garment.endswith("Jersey") or garment in {"Top", "Tank Top"}
    extra = [en for pat, en in MOD_RULES if re.search(pat, zh) and en not in mods]
    if not top:
        extra = [e for e in extra if e not in {"Top Only", "Reversible"}]
    extra = [e for e in extra if e not in {"Home", "Away"} or ("Home & Away" not in mods and "Away" not in mods and "Home" not in mods)]
    if fixed in BOTTOMS:
        extra = [e for e in extra if e != "Windproof"]
    if not extra and fixed == garment:
        return None
    new_mods = list(dict.fromkeys(mods + extra))

    def assemble(m):
        return " ".join(([f"{team} Style"] if team else []) + m + ([sport] if sport else []) + [fixed])

    for droppable in DROP_ORDER:
        if len(assemble(new_mods)) > MAX_BASE and droppable in new_mods:
            new_mods.remove(droppable)
    return "Custom " + assemble(new_mods)


def titles(base: str, code: str) -> tuple[str, str]:
    # same format as differentiate_product_names.descriptions()
    headline = base[len("Custom ") :]
    seo_title = f"{headline} – {code} | OEM Teamwear"
    lead = f"{base} for schools, clubs and teams."
    tail = f"Add team colors, logos, player names and numbers. Ask us about Style {code}."
    meta = f"{lead} {tail}" if len(lead) + len(tail) + 1 <= 160 else f"{base}. {tail}"
    keyword = f"{headline.lower()} style {code}"
    return seo_title, meta, keyword


def main() -> None:
    dry = "--dry-run" in sys.argv
    products = json.loads((DATA / "products.json").read_text(encoding="utf-8"))["products"]
    doc = json.loads(TAXONOMY.read_text(encoding="utf-8"))
    taxonomy = doc["products"]
    zh_by_id = {str(p["id"]): p["name"] for p in products}

    changes = {}  # pid -> (old base, new base)
    for pid, rec in taxonomy.items():
        current = rec.get("nameEn", "")
        if " – Style " not in current or rec.get("status") != "Confirmed":
            continue
        base, code = current.split(" – Style ")
        new = new_base(zh_by_id.get(pid, ""), base[len("Custom ") :])
        if new and new != base:
            changes[pid] = (base, new, code)

    mod_count = Counter()
    thin_left = 0
    long_titles = []
    for pid, rec in taxonomy.items():
        current = rec.get("nameEn", "")
        if " – Style " not in current or rec.get("status") != "Confirmed":
            continue
        base, code = current.split(" – Style ")
        if pid in changes:
            base = changes[pid][1]
        _, mods, _, _ = split_base(base[len("Custom ") :])
        if all(m in AUDIENCE for m in mods):
            thin_left += 1
        mod_count.update(m for m in mods if m not in AUDIENCE)
        long_titles.append(len(titles(base, code)[0]))

    print(f"renamed={len(changes)} still generic={thin_left}")
    print(f"seoTitle > 60 chars: {sum(n > 60 for n in long_titles)} of {len(long_titles)}; longest {max(long_titles)}")
    print("attribute counts after:")
    for m, n in mod_count.most_common(45):
        print(f"  {n:3}  {m}")
    print("renames:")
    for pid, (old, new, code) in changes.items():
        print(f"  {pid:>5} | {zh_by_id.get(pid, '')[:30]:<30} | {old}  =>  {new}")

    if dry:
        return
    backup = Path(str(TAXONOMY) + ".bak-enrich")
    if not backup.exists():
        shutil.copyfile(TAXONOMY, backup)
    for pid, rec in taxonomy.items():
        current = rec.get("nameEn", "")
        if " – Style " not in current or rec.get("status") != "Confirmed":
            continue
        base, code = current.split(" – Style ")
        if pid in changes:
            base = changes[pid][1]
            rec["nameEn"] = f"{base} – Style {code}"
        rec["seoTitle"], rec["metaDescription"], rec["keyword"] = titles(base, code)
    TAXONOMY.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("written")


if __name__ == "__main__":
    main()
