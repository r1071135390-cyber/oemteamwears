"""Generate a unique intro paragraph for every product page.

Coverage: all products in products.json (keyed by "<categorySlug>-<id>").

Copy is assembled from sentence banks + attributes that are actually present
in the public English name (sleeve, fit, version, closure, age group, ...) plus
real data (sport / category, garment, number of reference colorways). Bank
choices are seeded by the slug, so pages sharing the same style name still get
different sentence combinations.

Content rules: no fabric composition, GSM or certification claims. Only the
approved business figures are used: MOQ from 10 pcs per style, production from
15 days, quotation within one working day, mock-up approval before production.

Usage: python scripts/generate_product_intros.py
Output: data/product-intros.json  { "<slug>": "<paragraph>" }
"""

import json
import re
import zlib
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

products = json.loads((DATA / "products.json").read_text(encoding="utf-8"))["products"]
taxonomy = json.loads((DATA / "product-taxonomy.json").read_text(encoding="utf-8"))["products"]
# Same style-code overrides as lib/data.ts (e.g. "B85" → "B85-2").
style_overrides = json.loads((DATA / "style-code-overrides.json").read_text(encoding="utf-8"))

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

# Same garment list as lib/product-specs.ts (longest first).
GARMENTS = sorted(
    [
        "5-Piece Compression Set", "Racerback Tank Top", "Compression Tank Top",
        "Sleeveless Jersey", "Compression Pants", "Goalkeeper Shorts",
        "Goalkeeper Jersey Set", "Goalkeeper Jersey", "Goalkeeper Pants",
        "Referee Jersey Set", "Referee Shorts", "Compression Set",
        "Knee-Length Pants", "3/4 Length Pants", "Compression Top",
        "Goalkeeper Set", "Sleeveless Top", "Shooting Shirt", "Towel Wristband",
        "Accessories Set", "Shin Guard Inserts", "Goalkeeper Gloves",
        "Shin Guards", "Uniform Set", "Referee Set", "Referee Pants",
        "Referee Jersey", "Training Jersey", "Training Top", "Windbreaker",
        "Sweatshirt", "Polo Shirt", "Racerback Top", "Long Pants", "Hoodie",
        "Tank Top", "Shorts", "Jacket", "T-Shirt", "Jersey", "Pants", "Skirt",
        "Socks", "Top",
    ],
    key=len,
    reverse=True,
)

TANK_GARMENTS = {
    "Tank Top", "Racerback Tank Top", "Sleeveless Jersey", "Sleeveless Top",
    "Racerback Top", "Compression Tank Top",
}

SPORT_DISPLAY = {
    "basketball": "basketball",
    "soccer": "soccer",
    "volleyball": "volleyball",
    "racket-sports": "racket sports",
    "running": "running",
    "track-field": "track and field",
    "rowing": "rowing",
}

SOCK_LENGTHS = [("Over-Calf", "over-calf"), ("Ankle", "ankle"), ("Crew", "crew"), ("Short", "short")]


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


def has(base: str, phrase: str) -> bool:
    return re.search(r"(^|\s)" + re.escape(phrase) + r"(?=\s|$)", base) is not None


def garment_of(base: str):
    set_match = re.match(r"^(.+) Set$", base)
    single = next((g for g in GARMENTS if base.endswith(g)), None)
    set_single = set_match and next((g for g in GARMENTS if set_match.group(1).endswith(g)), None)
    if single:
        return single
    if set_single:
        return f"{set_single} Set"
    if "Dress with Leggings" in base:
        return "Dress with Leggings"
    return "item"


def article(word: str) -> str:
    w = word.lower()
    v = w[0] in "aeiou" and not (w[0] == "u" and w[1:2] not in "aeiou")
    return ("An " if v else "A ") + word if False else ("an " if v else "a ") + word


def seed(slug: str, tag: str) -> int:
    return zlib.crc32(f"{slug}:{tag}".encode())


def attribute_sentences(base: str, garment: str):
    """Ordered (priority) attribute sentences that are true for this name."""
    out = []
    if has(base, "Reversible"):
        out.append([
            "It is a reversible style, so one garment gives two looks and each side can carry its own colors, crest and numbers.",
            "The construction is reversible: two colorways in one garment, with crest and numbers on each side.",
        ])
    if has(base, "Home & Away"):
        out.append(["It comes in home and away versions, so both kits can be ordered together in one production run."])
    elif has(base, "Home"):
        out.append([
            "This is the home version of the design; the same template can be produced in a contrasting away colorway within the same order.",
            "It is the home colorway of the design, and an away version can be ordered alongside it.",
        ])
    elif has(base, "Away"):
        out.append([
            "This is the away version of the design; the same template can be produced in a home colorway within the same order.",
            "It is the away colorway of the design, and a home version can be ordered alongside it.",
        ])
    if has(base, "Blank"):
        out.append(["It is listed as a blank style, so it can be produced without branding; logos, names and numbers can be added whenever you need them."])
    if has(base, "Top Only"):
        out.append([
            "This listing covers the top only; add shorts or pants from the same range to complete the kit.",
            "The listing is for the top only, so bottoms are ordered as separate styles.",
        ])
    if has(base, "Layered Look"):
        out.append(["The design has a layered look built in, so it reads as two garments in one piece."])
    if has(base, "Slim Fit"):
        out.append([
            "The cut is Slim Fit, with a narrower shoulder line than our regular styles.",
            "It has a Slim Fit, narrow-shoulder cut; send your roster and we will advise on sizing with your quotation.",
        ])
    if has(base, "Long Sleeve"):
        out.append([
            "It is cut with long sleeves for cooler halls and outdoor sessions.",
            "The long sleeves cover the arms for colder training days and outdoor play.",
        ])
    elif has(base, "Short Sleeve"):
        out.append([
            "It is cut with short sleeves.",
            "The short-sleeve cut leaves the arm clear during play.",
        ])
    elif garment in TANK_GARMENTS:
        out.append([
            "It is sleeveless, leaving the shoulders free for a full range of movement.",
            "The sleeveless cut keeps the arms and shoulders unrestricted.",
        ])
    if has(base, "Half-Zip"):
        out.append([
            "A half-zip opening at the neck lets the wearer adjust ventilation.",
            "The half-zip front makes the top easy to pull on and adjust during warm-ups.",
        ])
    elif has(base, "Full-Zip"):
        out.append(["The full-zip front opens completely, so the garment can be worn open or closed."])
    if has(base, "Hooded") or garment == "Hoodie":
        out.append(["The hood adds coverage for outdoor warm-ups, travel and cold-weather training."])
    if has(base, "Goalkeeper"):
        out.append(["It is a goalkeeper style, normally ordered in a colorway that stands apart from the outfield kit."])
    if has(base, "Referee"):
        out.append(["It is a referee style, produced in the colors your officials need."])
    if has(base, "Men's & Women's"):
        out.append(["It is listed in men's and women's versions, so a mixed squad can order from one style."])
    elif has(base, "Women's"):
        out.append([
            "It is a women's cut, available on its own or combined with other styles in one team order.",
            "It is a women's style that can be ordered alone or alongside other garments in one team order.",
        ])
    if has(base, "Youth & Adult"):
        out.append([
            "It is offered for youth and adult players, and both size groups can be combined in one order.",
            "Youth and adult sizes are available, so a squad from juniors to seniors can order from one style.",
        ])
    elif has(base, "Youth"):
        out.append(["It is listed in youth sizes, with names and numbers applied per player."])
    elif has(base, "Adult"):
        out.append(["It is listed in adult sizes."])
    if has(base, "Quick-Dry"):
        out.append(["The style name lists it as quick-dry."])
    if has(base, "Fleece-Lined"):
        out.append(["It is listed as fleece-lined, which suits colder training days and outdoor wear."])
    if has(base, "Woven"):
        out.append(["The style name lists it as woven."])
    if has(base, "Mesh"):
        out.append(["The style name lists it as mesh."])
    if has(base, "Double Pocket"):
        out.append(["It is listed with two pockets."])
    elif has(base, "Single Pocket"):
        out.append(["It is listed with one pocket."])
    if garment == "Socks":
        length = next((l for w, l in SOCK_LENGTHS if has(base, w)), None)
        if length:
            out.append([f"The socks come in {length} length and can be added to a uniform order so the whole squad matches."])
        if has(base, "Striped"):
            out.append(["The socks have a striped design."])
    if has(base, "Jacquard"):
        out.append(["The style name lists it as jacquard."])
    return out


# General notes per garment family (no fabric or certification claims).
FAMILY_NOTES = {
    "jersey": [
        "Crest, player names and numbers are applied to the style you approve.",
        "It is the shirt your squad wears on match day, finished with your crest, names and numbers.",
        "Use it as the base for a match kit in your own colors and branding.",
        "Send your crest, colors and roster and we apply them to this cut.",
        "The design stays as shown; your colors, crest and numbers make it your team's.",
        "Pair it with shorts or pants from the same range for a full kit.",
    ],
    "set": [
        "The pieces are produced together so the whole kit reads as one design.",
        "Each piece in the set is cut to the size on your roster, so one player can take a different size top and bottom.",
        "Order it as a complete kit, or as the base for a full squad order with names and numbers.",
        "The pieces share one design language, with your crest, names and numbers applied throughout.",
        "Sets are produced as one order, which keeps colors consistent between top and bottom.",
    ],
    "top": [
        "It works for training sessions, warm-ups and match day alike.",
        "Wear it on its own in warm weather or layer it under a jacket in the cold.",
        "Crest, sponsor logos and player names can all be placed on this style.",
        "Pair it with shorts or pants from the same range to complete a kit.",
    ],
    "shorts": [
        "Pair it with any jersey from the same range to complete the kit.",
        "Numbers or a small crest can be added to the leg on request.",
        "Each pair is cut to the size on your roster, so mixed sizes are no problem.",
    ],
    "pants": [
        "It suits warm-ups, travel and cold-weather training.",
        "Pair it with a matching jacket or jersey from the same range.",
        "It is produced to your roster sizes, with mixed youth and adult sizes in one order.",
    ],
    "jacket": [
        "It is made for the bench, travel and cold-weather warm-ups.",
        "Your crest and club name can be placed on the chest, back or sleeve.",
        "Order it alongside the match kit so the whole squad dresses consistently.",
    ],
    "polo": [
        "It suits coaches, staff, travel days and club events.",
        "Your crest can be printed or embroidered on the chest.",
    ],
    "socks": [
        "Order it with the kit so socks, jersey and shorts arrive as one delivery.",
        "Add it to a uniform order so the whole squad is dressed consistently.",
    ],
    "tshirt": [
        "It suits training sessions, team events and club merchandise.",
        "Your logo, team name or event artwork can be printed on front and back.",
    ],
    "other": [
        "It can be ordered on its own or added to a larger team order.",
        "Tell us your colors and branding and we apply them to this style.",
    ],
}


def pick(variants, slug: str, tag: str) -> str:
    if isinstance(variants, str):
        return variants
    return variants[seed(slug, tag) % len(variants)]


def make_intro(item: dict, rec: dict, slug: str) -> str:
    base = re.sub(r"^Custom ", "", rec.get("nameEn") or item.get("name", ""))
    base = base.split(" – Style ")[0]
    garment = garment_of(base)
    g = garment.lower()
    plural = garment.endswith("s") and not garment.endswith("Set")
    sport = rec.get("sportSlug")
    if sport in SPORT_DISPLAY:
        label = SPORT_DISPLAY[sport]
    else:
        label = ZH_TO_SLUG.get(
            next((zh for zh in item.get("categories", []) if zh in ZH_TO_SLUG), "运动休闲"),
            "sportswear",
        ).replace("-", " ")
    code = style_overrides.get(item["id"]) or item.get("labelCode") or item["id"]

    n = len(item.get("colorways") or [])
    if n > 1:
        cw = pick([
            f", shown in {n} reference colorways",
            f" — the gallery shows {n} reference colorways",
            f" with {n} reference colorways in the gallery",
            f", photographed in {n} reference colorways",
        ], slug, "cw")
    else:
        cw = ""

    if plural:
        s1 = pick([
            f"Style {code} is our {g} style from the {label} range{cw}.",
            f"Style {code} {g} are produced to order for {label} teams{cw}.",
            f"Style {code} is our {g} design in the {label} catalogue{cw}.",
            f"Meet Style {code}, {g} made to order in your team colors{cw}.",
            f"Style {code} {g} are made for {label} squads{cw}.",
        ], slug, "s1")
    else:
        a = article(g)
        s1 = pick([
            f"Style {code} is {a} from the {label} range{cw}.",
            f"Style {code} is {a} that we produce to order for {label} teams{cw}.",
            f"Style {code} is {a} in the {label} catalogue{cw}.",
            f"Meet Style {code}, {a} made to order in your team colors{cw}.",
            f"Style {code} is {a} designed for {label} squads{cw}.",
            f"Style {code} sits in our {label} range as {a}{cw}.",
        ], slug, "s1")

    # One garment-family sentence so pages differ even where names are identical.
    if garment in TANK_GARMENTS or garment in ("Shooting Shirt",):
        fam = "top"
    elif garment in ("Jersey", "Training Jersey", "Goalkeeper Jersey", "Referee Jersey"):
        fam = "jersey"
    elif garment.endswith("Set"):
        fam = "set"
    elif garment in ("Shorts", "Goalkeeper Shorts", "Referee Shorts"):
        fam = "shorts"
    elif "Pants" in garment:
        fam = "pants"
    elif garment in ("Jacket", "Hoodie", "Sweatshirt", "Windbreaker"):
        fam = "jacket"
    elif garment == "Polo Shirt":
        fam = "polo"
    elif garment == "Socks":
        fam = "socks"
    elif garment == "T-Shirt":
        fam = "tshirt"
    elif garment in ("Top", "Training Top", "Compression Top"):
        fam = "top"
    else:
        fam = "other"
    s2 = pick(FAMILY_NOTES[fam], slug, "fam")

    attrs = attribute_sentences(base, garment)
    chosen = []
    if attrs:
        start = seed(slug, "attr") % len(attrs)
        order = (attrs[start:] + attrs[:start])[:2]
        chosen = [pick(v, slug, f"a{i}") for i, v in enumerate(order)]

    part_a = pick([
        "Orders start from 10 pieces per style, with sizes mixed within the minimum.",
        "The minimum order is 10 pieces per style.",
        "It is made to order, never pulled from stock.",
        "Each piece is produced to the size list you provide, so youth and adult sizes can be combined.",
        "Your team colors, crest, sponsor logos, player names and numbers are applied to the style you choose.",
    ], slug, "ca")
    part_b = pick([
        "You receive a quotation within one working day, and production starts only after you approve the digital mock-up.",
        "Production runs from 15 days, with the schedule confirmed in your quotation; nothing is produced before you approve the mock-up.",
        "We send a digital mock-up first, and your quotation arrives within one working day.",
        "The approved style and print setup are kept on file, so re-orders repeat the same kit.",
        "Approve the mock-up before production, and you will have your quotation within one working day.",
    ], slug, "cb")

    return " ".join([s1, s2, *chosen, f"{part_a} {part_b}"])


result = {}
groups = defaultdict(list)
for item in products:
    rec = taxonomy[item["id"]]
    slug = f"{category_slug(item)}-{item['id']}"
    result[slug] = make_intro(item, rec, slug)
    base = re.sub(r"^Custom |\s*[–-]\s*Style .*$", "", rec["nameEn"])
    groups[(rec.get("sportSlug"), base)].append(slug)

(DATA / "product-intros.json").write_text(
    json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8"
)

dupes = sum(1 for c in Counter(result.values()).values() if c > 1)
lengths = [len(t.split()) for t in result.values()]
print(f"generated {len(result)} intros; duplicate texts: {dupes}")
print(f"words per intro: min {min(lengths)}, avg {sum(lengths)/len(lengths):.0f}, max {max(lengths)}")


def words(t):
    return set(re.findall(r"[a-z0-9']+", t.lower()))


def _overlap():
    worst, worst_pair, total, pairs = 0, None, 0, 0
    for key, slugs in groups.items():
        ws = [words(result[s]) for s in slugs]
        for a in range(len(ws)):
            for b in range(a + 1, len(ws)):
                ov = len(ws[a] & ws[b]) / len(ws[a] | ws[b])
                total += ov
                pairs += 1
                if ov > worst:
                    worst, worst_pair = ov, (key[1], sorted(ws[a] & ws[b]))
    if worst_pair:
        print("most shared words in one same-name pair:", worst_pair[1])
    return worst, (total / pairs if pairs else 0)


worst, avg = _overlap()
print(f"word-overlap (Jaccard) between same-name products: avg {avg:.0%}, max {worst:.0%}")
