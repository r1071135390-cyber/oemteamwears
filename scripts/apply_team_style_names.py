"""Apply the "{Team} Style" naming policy to taxonomy product names (2026-11-23).

Business decision: club/national team names are ALLOWED again in public
product names, written as "{Team} Style" — e.g. "bull篮球服" →
"Custom Bulls Style Basketball ...". This supersedes the 2026-11-22
neutral-name scrub recorded in lib/naming.ts comments.

What it rewrites (only for products whose cleaned Chinese title contains a
team keyword, gated by sport to avoid false positives):
  - product-taxonomy.json  nameEn          "Custom Basketball ... – Style 76"
      → "Custom 76ers Style Basketball ... – Style 76"
  - product-taxonomy.json  seoTitle        "Custom Basketball ... – 76"
      → "Custom 76ers Style Basketball ... – 76"
  - product-taxonomy.json  metaDescription "Custom basketball ... Ask us about Style 76."
      → "Custom 76ers style basketball ... Ask us about Style 76."

Idempotent: records already carrying "{Team} Style" are skipped.
Backup: data/product-taxonomy.json.bak-teamstyle

Usage: python scripts/apply_team_style_names.py [--dry-run]
"""

import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

NBA_TEAMS = {
    "公牛": "Bulls",
    "湖人": "Lakers",
    "热火": "Heat",
    "火箭": "Rockets",
    "勇士": "Warriors",
    "快船": "Clippers",
    "篮网": "Nets",
    "尼克斯": "Knicks",
    "马刺": "Spurs",
    "凯尔特人": "Celtics",
    "76人": "76ers",
    "雄鹿": "Bucks",
    "掘金": "Nuggets",
    "太阳": "Suns",
    "开拓者": "Trail Blazers",
    "国王": "Kings",
    "魔术": "Magic",
    "老鹰": "Hawks",
    "黄蜂": "Hornets",
    "活塞": "Pistons",
    "步行者": "Pacers",
    "爵士": "Jazz",
    "灰熊": "Grizzlies",
    "鹈鹕": "Pelicans",
    "森林狼": "Timberwolves",
    "猛龙": "Raptors",
    "奇才": "Wizards",
    "雷霆": "Thunder",
    "独行侠": "Mavericks",
    "小牛": "Mavericks",
    "超音速": "SuperSonics",
}

SOCCER_CLUBS = {
    "皇家马德里": "Real Madrid",
    "皇马": "Real Madrid",
    "巴塞罗那": "Barcelona",
    "巴萨": "Barcelona",
    "曼城": "Man City",
    "曼联": "Man United",
    "利物浦": "Liverpool",
    "阿森纳": "Arsenal",
    "切尔西": "Chelsea",
    "热刺": "Tottenham",
    "拜仁": "Bayern Munich",
    "多特蒙德": "Dortmund",
    "尤文图斯": "Juventus",
    "尤文": "Juventus",
    "巴黎圣日耳曼": "PSG",
    "AC米兰": "AC Milan",
    "国际米兰": "Inter Milan",
    "国米": "Inter Milan",
    "马德里竞技": "Atletico Madrid",
    "马竞": "Atletico Madrid",
    "那不勒斯": "Napoli",
    "阿贾克斯": "Ajax",
    "本菲卡": "Benfica",
    "波尔图": "Porto",
    "摩纳哥": "Monaco",
    "里昂": "Lyon",
    "勒沃库森": "Leverkusen",
    "莱比锡": "Leipzig",
    "塞维利亚": "Sevilla",
    "比利亚雷亚尔": "Villarreal",
    "皇家社会": "Real Sociedad",
    "毕尔巴鄂": "Athletic Bilbao",
    "拉齐奥": "Lazio",
    "佛罗伦萨": "Fiorentina",
}

NATIONAL_TEAMS = {
    "阿根廷": "Argentina",
    "葡萄牙": "Portugal",
    "意大利": "Italy",
    "巴西": "Brazil",
    "德国": "Germany",
    "法国": "France",
    "英格兰": "England",
    "西班牙": "Spain",
    "荷兰": "Netherlands",
    "比利时": "Belgium",
    "克罗地亚": "Croatia",
    "瑞典": "Sweden",
    "挪威": "Norway",
    "墨西哥": "Mexico",
    "加拿大": "Canada",
    "韩国": "South Korea",
    "中国": "China",
    "美国": "USA",
    "土耳其": "Turkey",
    "澳大利亚": "Australia",
    "日本": "Japan",
    "瑞士": "Switzerland",
    "丹麦": "Denmark",
    "波兰": "Poland",
    "乌克兰": "Ukraine",
    "塞尔维亚": "Serbia",
    "捷克": "Czechia",
    "苏格兰": "Scotland",
    "威尔士": "Wales",
    "爱尔兰": "Ireland",
    "希腊": "Greece",
}

# Longest keys first so "皇家马德里" wins over "皇马", "巴塞罗那" over "巴萨".
def _sorted(d):
    return sorted(d.items(), key=lambda kv: -len(kv[0]))

NBA_SORTED = _sorted(NBA_TEAMS)
SOC_SORTED = _sorted(SOCCER_CLUBS)
NAT_SORTED = _sorted(NATIONAL_TEAMS)

NOISE_TAIL = re.compile(r"[-–—]\s*(老款|新款)?(来货|报货|断码|断货|缺码|应推|当天|今天|后天).*")
PARENS = re.compile(r"[（(][^）)]*[）)]")


def clean_title(raw: str) -> str:
    text = PARENS.sub(" ", raw)
    text = NOISE_TAIL.sub(" ", text)
    return re.sub(r"\s+", " ", text).strip()


def find_team(sport_slug: str, title: str) -> tuple[str, str] | None:
    if sport_slug == "basketball":
        for zh, en in NBA_SORTED:
            if zh in title:
                return en, zh
    if sport_slug == "soccer":
        for zh, en in SOC_SORTED:
            if zh in title:
                return en, zh
    for zh, en in NAT_SORTED:
        if zh in title:
            return en, zh
    return None


def main() -> None:
    dry_run = "--dry-run" in sys.argv

    taxonomy_path = DATA / "product-taxonomy.json"
    taxonomy = json.loads(taxonomy_path.read_text(encoding="utf-8"))
    products = json.loads((DATA / "products.json").read_text(encoding="utf-8"))["products"]
    pmap = {i["id"]: i for i in products}

    changed = Counter()
    skipped = Counter()
    samples = []

    for pid, rec in taxonomy["products"].items():
        item = pmap.get(pid)
        if not item:
            continue
        sport = rec.get("sportSlug") or ""
        title = clean_title(item.get("name", ""))
        match = find_team(sport, title)
        if not match:
            continue
        en, zh = match
        marker = f"{en} Style"

        name_en = rec.get("nameEn") or ""
        seo = rec.get("seoTitle") or ""
        meta = rec.get("metaDescription") or ""

        if marker in name_en:
            skipped["already"] += 1
            continue
        if not name_en.startswith("Custom "):
            skipped["unexpected-format"] += 1
            continue

        new_name = name_en.replace("Custom ", f"Custom {marker} ", 1)
        new_seo = seo.replace("Custom ", f"Custom {marker} ", 1) if seo else seo
        new_meta = meta
        if meta.startswith("Custom "):
            new_meta = meta.replace("Custom ", f"Custom {en} style ", 1)

        if not dry_run:
            rec["nameEn"] = new_name
            rec["seoTitle"] = new_seo
            rec["metaDescription"] = new_meta
        changed[en] += 1
        if len(samples) < 6:
            samples.append((pid, zh, en, name_en, new_name))

    print("changed:", sum(changed.values()))
    print("by team:", dict(changed.most_common()))
    print("skipped:", dict(skipped))
    for pid, zh, en, old, new in samples:
        print(f"  {pid} {zh}→{en}\n    old: {old}\n    new: {new}")

    if not dry_run:
        shutil.copyfile(taxonomy_path, DATA / "product-taxonomy.json.bak-teamstyle")
        taxonomy_path.write_text(
            json.dumps(taxonomy, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        print("written (backup: product-taxonomy.json.bak-teamstyle)")


if __name__ == "__main__":
    main()
