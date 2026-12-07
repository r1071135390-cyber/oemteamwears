"""Give taxonomy product names real attribute differentiation (SEO P0, 2026-12-02).

Problem: 302 products were all called "Custom Basketball Jerseys – Style X",
140 "Custom Racket Sports Jerseys", 63 "Custom Teamwear Product".

Source of truth: the supplier's Chinese product title in data/products.json.
Only attributes that are literally written there are used (sleeve, blank,
home/away, colour, reversible, half-zip, pockets...). Nothing is guessed from
images and no fabric/composition claims are added.

What it rewrites for every product whose name carries a style code:
  - nameEn          "Custom {attributes} {sport} {garment} – Style {code}"
  - seoTitle        "{nameEn without 'Custom '} | OEM Teamwear" style code kept
  - metaDescription / keyword  regenerated from the new base name
Slugs, style codes and URLs are untouched. Team "{Team} Style" prefixes from
apply_team_style_names.py are preserved.

Usage: python scripts/differentiate_product_names.py [--dry-run]
Backup: data/product-taxonomy.json.bak-diffnames
"""

import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
TAXONOMY = DATA / "product-taxonomy.json"

MAX_BASE = 64  # chars allowed before " – Style X"; lowest-priority mods drop first
SPORTS = {"Basketball", "Soccer", "Volleyball", "Racket Sports", "Rowing", "Running",
          "Track & Field", "Table Tennis", "Badminton", "Tennis"}

COLORS = [
    ("白色", "White"), ("红色", "Red"), ("黑色", "Black"), ("蓝色", "Blue"),
    ("绿色", "Green"), ("紫色", "Purple"), ("黄色", "Yellow"), ("金色", "Gold"),
    ("灰色", "Gray"), ("粉色", "Pink"), ("橙色", "Orange"),
]

# Sport token in the *current* English base -> (sport word, garment word)
REST_TOKENS = [
    ("Track & Field", "Track & Field", "Jersey"),
    ("Racket Sports", "Racket Sports", None),
    ("Basketball", "Basketball", None),
    ("Soccer", "Soccer", None),
    ("Volleyball", "Volleyball", None),
    ("Rowing", "Rowing", None),
    ("Running", "Running", None),
    ("Uniform Set", None, "Uniform Set"),
    ("Training Wear", None, "Training Jersey"),
    ("Jerseys", None, "Jersey"),
    ("Sports Singlets", None, "Tank Top"),
    ("Sports Shorts", None, "Shorts"),
    ("Sports Pants", None, "Pants"),
    ("Team Polos", None, "Polo Shirt"),
    ("Team Jackets", None, "Jacket"),
    ("Hoodies & Sweatshirts", None, "Sweatshirt"),
    ("Sports T-Shirts", None, "T-Shirt"),
    ("Teamwear Product", None, "Top"),
]

NOISE = re.compile(r"[（(][^（）()]*[）)]")


def clean_title(zh: str) -> str:
    """Drop bracketed stock notes such as (老款今天报货后天拿) before matching."""
    return NOISE.sub("", zh)


def sport_word(zh: str) -> str | None:
    racket = sum(("乒羽网" in zh, "乒乓球" in zh and "羽毛球" in zh))
    if "篮球" in zh:
        return "Basketball"
    if "足球" in zh:
        return "Soccer"
    if "排球" in zh:
        return "Volleyball"
    if "啦啦队" in zh:
        return "Cheerleading"
    if "田径" in zh:
        return "Track & Field"
    if racket or "乒羽网" in zh or ("乒乓球" in zh and "羽毛球" in zh):
        return "Racket Sports"
    if "乒乓球" in zh:
        return "Table Tennis"
    if "羽毛球" in zh:
        return "Badminton"
    if "网球" in zh:
        return "Tennis"
    if "跑步" in zh or "健跑" in zh or "马拉松" in zh:
        return "Running"
    return None


def garment_word(zh: str) -> str | None:
    has = lambda *ks: any(k in zh for k in ks)
    if has("紧身衣"):
        if "五件套" in zh:
            return "5-Piece Compression Set"
        if "套装" in zh:
            return "Compression Set"
        if "背心" in zh:
            return "Compression Tank Top"
        if has("裤"):
            return "Compression Pants"
        return "Compression Top"
    if has("门将", "守门员", "龙门"):
        if "短裤" in zh:
            return "Goalkeeper Shorts"
        if "长裤" in zh:
            return "Goalkeeper Pants"
        return "Goalkeeper Set" if "套装" in zh else "Goalkeeper Jersey"
    if "裁判" in zh:
        if "短裤" in zh:
            return "Referee Shorts"
        if "长裤" in zh:
            return "Referee Pants"
        return "Referee Set" if "套装" in zh else "Referee Jersey"
    if "裙子" in zh:
        return "Skirt"
    if "短裤" in zh:
        return "Shorts"
    if has("九分裤", "七分裤"):
        return "3/4 Length Pants"
    if "五分裤" in zh:
        return "Knee-Length Pants"
    if "长裤" in zh:
        return "Long Pants"
    if "裤子" in zh:
        return "Pants"
    if has("POLO", "polo", "Polo"):
        return "Polo Shirt"
    if "卫衣" in zh:
        return "Sweatshirt"
    if "风衣" in zh:
        return "Windbreaker"
    if has("外套", "夹克"):
        return "Jacket"
    if "T恤" in zh:
        return "T-Shirt"
    if "工字背心" in zh:
        return "Racerback Tank Top"
    if "背心" in zh:
        return "Tank Top"
    if "无袖" in zh:
        return "Sleeveless Jersey"
    if "投篮服" in zh:
        return "Shooting Shirt"
    if "套装" in zh:
        return "Uniform Set"
    if has("长袖", "短袖", "运动装", "运动服", "运动上衣", "球服", "训练服", "球衣", "上衣", "衫"):
        return None  # decided together with the sport word below
    if "裤" in zh:
        return "Pants"
    return ""  # no garment keyword in the Chinese title


ACCESSORIES = re.compile(r"袜|护腿板|插板|手套|护腕|配饰")
BOTTOMS = {"Shorts", "Long Pants", "Pants", "Skirt", "3/4 Length Pants", "Knee-Length Pants"}
SET_WORDS = {"Uniform Set", "Compression Set"}


def new_base(zh_raw: str, current: str, record_sport: str | None = None) -> str | None:
    """Return the new base name (without style code), or None to keep the current one."""
    if " – Style " not in current:
        return None
    base = current.split(" – Style ")[0]
    m = re.match(r"Custom (.+?) Style (.+)$", base)
    team, rest = (m.group(1), m.group(2)) if m else (None, base[len("Custom "):])
    zh = clean_title(zh_raw)
    if "袜" in zh:  # the 546 sock series: sport, length and fit are all in the title
        sock_mods = []
        if "儿童款" in zh and "成人" in zh:
            sock_mods.append("Youth & Adult")
        elif "儿童款" in zh:
            sock_mods.append("Youth")
        elif "成人款" in zh:
            sock_mods.append("Adult")
        if has := next((en for cn, en in (("船袜", "Ankle"), ("长筒", "Over-Calf"), ("中筒", "Crew"), ("短筒", "Short")) if cn in zh), None):
            sock_mods.append(has)
        if "条纹" in zh:
            sock_mods.append("Striped")
        if "单只装" in zh:
            sock_mods.append("Single")
        return " ".join(["Custom"] + sock_mods + [sport_word(zh) or "Sports", "Socks"])
    if ACCESSORIES.search(zh):
        return None

    sport = sport_word(zh)
    garment = garment_word(zh)
    for token, rest_sport, rest_garment in REST_TOKENS:
        if token in rest:
            sport = sport or rest_sport
            garment = rest_garment if garment is None else (garment or rest_garment)
            break
    else:
        if garment is None:
            return None
    if garment is None or garment == "":
        garment = ("Jersey" if sport else "Top") if "套装" not in zh else "Uniform Set"
    if garment == "Top" and rest_garment == "Top" and record_sport in SPORTS:
        garment = "Jersey"
    sport = sport or (record_sport if record_sport in SPORTS else None)
    if not sport and garment == "Training Jersey":
        garment = "Training Top"

    has = lambda *ks: any(k in zh for k in ks)
    color = next((en for cn, en in COLORS if cn in zh), None)
    home, away = "主场" in zh, "客场" in zh
    sleeve = "Long Sleeve" if "长袖" in zh else "Short Sleeve" if "短袖" in zh else None
    hooded = has("连帽", "带帽", "拉链帽", "帽外套")
    half_zip = has("半拉") and garment not in BOTTOMS
    full_zip = has("拉链", "全拉") and not half_zip and garment not in BOTTOMS
    tank_garments = {"Tank Top", "Racerback Tank Top", "Sleeveless Jersey", "Polo Shirt", "Compression Tank Top"}
    mods = []
    if "光版" in zh or "光板" in zh:
        mods.append("Blank")
    if home and away:
        mods.append("Home & Away")
    elif home:
        mods.append("Home")
    elif away:
        mods.append("Away")
    if color and not (home or away):
        mods.append(color)
    if has("双面穿", "双面上衣", "双面"):
        mods.append("Reversible")
    if has("儿童成人", "童装", "成人儿童"):
        mods.append("Youth & Adult")
    if "窄肩" in zh:
        mods.append("Slim Fit")
    if has("双插袋", "双袋", "双口袋"):
        mods.append("Double Pocket")
    elif has("单口袋", "单袋", "单插袋"):
        mods.append("Single Pocket")
    if sleeve and garment not in tank_garments:
        mods.append(sleeve)
    if half_zip:
        mods.append("Half-Zip")
    if full_zip:
        mods.append("Full-Zip")
    if hooded and garment in {"Jacket", "Sweatshirt", "Windbreaker", "Uniform Set"}:
        garment = "Hoodie" if garment == "Sweatshirt" else f"Hooded {garment}"
    if "套装" in zh and garment not in SET_WORDS and not garment.endswith(" Set"):
        garment += " Set"
    if has("训练款", "训练服", "训练") and "Training" not in garment:
        mods.append("Training")
    if has("加绒"):
        mods.insert(0, "Fleece-Lined")
    if has("速干"):
        mods.insert(0, "Quick-Dry")
    if has("梭织"):
        mods.insert(0, "Woven")
    if re.search(r"女装|女士|(?<!男)女款", zh):
        mods.append("Women's")

    def assemble(mods_):
        training = ["Training"] if "Training" in mods_ else []
        head = [m for m in mods_ if m != "Training"]
        return " ".join(
            ["Custom"] + ([f"{team} Style"] if team else []) + head
            + ([sport] if sport else []) + training + [garment]
        )

    for droppable in ["Youth & Adult", "Slim Fit", color, "Training", "Quick-Dry", "Woven"]:
        if droppable and droppable in mods and len(assemble(mods)) > MAX_BASE:
            mods.remove(droppable)
    return assemble(mods)


def descriptions(base: str, code: str) -> tuple[str, str]:
    headline = base[len("Custom "):]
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

    before = Counter()
    after = Counter()
    changed = 0
    skipped = []
    samples = {}
    for pid, rec in taxonomy.items():
        current = rec["nameEn"]
        before[re.sub(r" – Style .*$", "", current)] += 1
        if rec.get("status") != "Confirmed":
            continue
        base = new_base(zh_by_id.get(pid, ""), current, rec.get("sport"))
        if not base or base == current.split(" – Style ")[0]:
            skipped.append(f"{pid} | {current} | {zh_by_id.get(pid, '')}")
            after[re.sub(r" – Style .*$", "", current)] += 1
            continue
        code = current.split(" – Style ")[1]
        rec["nameEn"] = f"{base} – Style {code}"
        rec["seoTitle"], rec["metaDescription"], rec["keyword"] = descriptions(base, code)
        changed += 1
        after[base] += 1
        samples.setdefault(base, (pid, zh_by_id.get(pid, "")))

    print(f"changed={changed} unchanged={len(skipped)}")
    print(f"distinct base names: before={len(before)} after={len(after)}")
    print("top clusters after:")
    for name, n in after.most_common(25):
        print(f"  {n:3d}  {name}")
    print("samples:")
    for name, (pid, zh) in sorted(samples.items()):
        print(f"  {pid:>5} | {zh[:40]:<40} | {name}")
    print("kept unchanged:")
    for line in skipped:
        print("  " + line)
    long_titles = [r["seoTitle"] for r in taxonomy.values() if len(r["seoTitle"]) > 70]
    print(f"seoTitle > 70 chars: {len(long_titles)}")
    for t in long_titles[:8]:
        print("   ", len(t), t)

    if dry:
        return
    shutil.copyfile(TAXONOMY, str(TAXONOMY) + ".bak-diffnames")
    TAXONOMY.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("written")


if __name__ == "__main__":
    main()
