/**
 * English display-name generator for imported listings.
 *
 * Pipeline:
 *  1. clean   — strip internal notes (parentheses, dash remarks, emojis)
 *  2. code    — pick the first model/style code that looks like a SKU
 *  3. tokens  — brand, team and product attributes found in the title
 *  4. compose — "{code} {brand} {team} {attrs} {type} {sport}"
 *
 * The original Chinese title is kept on the product record for reference.
 */

const NOISE_TAIL = /[-–—]\s*(老款|新款)?(来货|报货|断码|断货|缺码|应推|当天|今天|后天).*/;
const OLD_STOCK = /(^|[\s-])旧款?(?=[\u4e00-\u9fff])/g;
const PARENS = /[（(][^）)]*[）)]/g;
const EMOJI_AND_SYMBOLS = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u2B50\u26BD\u26BE\uFF08\uFF09]/gu;
const WHITESPACE = /\s+/g;

const BRAND_MAP: Array<[RegExp, string]> = [];

const TEAM_MAP: Array<[string, string]> = [
  // Policy (2026-11-23): club and national team names are allowed again,
  // always rendered as "{Team} Style" in generated titles.
  // National teams
  ["阿根廷", "Argentina"],
  ["葡萄牙", "Portugal"],
  ["意大利", "Italy"],
  ["巴西", "Brazil"],
  ["德国", "Germany"],
  ["法国", "France"],
  ["英格兰", "England"],
  ["西班牙", "Spain"],
  ["荷兰", "Netherlands"],
  ["比利时", "Belgium"],
  ["克罗地亚", "Croatia"],
  ["瑞典", "Sweden"],
  ["挪威", "Norway"],
  ["墨西哥", "Mexico"],
  ["加拿大", "Canada"],
  ["韩国", "South Korea"],
  ["中国", "China"],
  // NBA clubs
  ["公牛", "Bulls"],
  ["湖人", "Lakers"],
  ["热火", "Heat"],
  ["火箭", "Rockets"],
  ["勇士", "Warriors"],
  ["快船", "Clippers"],
  ["篮网", "Nets"],
  ["尼克斯", "Knicks"],
  ["马刺", "Spurs"],
  ["凯尔特人", "Celtics"],
  ["76人", "76ers"],
  ["雄鹿", "Bucks"],
  ["掘金", "Nuggets"],
  ["太阳", "Suns"],
  ["开拓者", "Trail Blazers"],
  ["国王", "Kings"],
  ["魔术", "Magic"],
  ["老鹰", "Hawks"],
  ["黄蜂", "Hornets"],
  ["活塞", "Pistons"],
  ["步行者", "Pacers"],
  ["爵士", "Jazz"],
  ["灰熊", "Grizzlies"],
  ["鹈鹕", "Pelicans"],
  ["森林狼", "Timberwolves"],
  ["猛龙", "Raptors"],
  ["奇才", "Wizards"],
  ["雷霆", "Thunder"],
  ["独行侠", "Mavericks"],
  ["超音速", "SuperSonics"],
  // Soccer clubs
  ["皇家马德里", "Real Madrid"],
  ["皇马", "Real Madrid"],
  ["巴塞罗那", "Barcelona"],
  ["巴萨", "Barcelona"],
  ["曼城", "Man City"],
  ["曼联", "Man United"],
  ["利物浦", "Liverpool"],
  ["阿森纳", "Arsenal"],
  ["切尔西", "Chelsea"],
  ["热刺", "Tottenham"],
  ["拜仁", "Bayern Munich"],
  ["多特蒙德", "Dortmund"],
  ["尤文图斯", "Juventus"],
  ["巴黎圣日耳曼", "PSG"],
  ["AC米兰", "AC Milan"],
  ["国际米兰", "Inter Milan"],
  ["马德里竞技", "Atletico Madrid"],
  ["那不勒斯", "Napoli"],
  ["阿贾克斯", "Ajax"],
];

/** Ordered attribute patterns — first match of each slot wins. */
const AUDIENCE_PATTERNS: Array<[RegExp, string]> = [
  [/童装|儿童|少儿/, "Kids"],
  [/大装|成人/, "Adult"],
  [/女款|女士/, "Women's"],
  [/男款|男士/, "Men's"],
];

/**
 * Image-label team names missing from TEAM_MAP — garbled/cropped OCR text
 * ("蓝网"/"特人") is ignored on purpose; add real label names here if a
 * "{Team} Style" name should be derived from the printed label.
 */
const LABEL_EXTRA_TEAM: Array<[string, string]> = [];

/** Ordered by how natural they read in an English product title. */
const STYLE_PATTERNS: Array<[RegExp, string]> = [
  [/主场/, "Home"],
  [/客场/, "Away"],
  [/长袖/, "Long Sleeve"],
  [/短袖/, "Short Sleeve"],
  [/双层/, "Double-Layer"],
  [/双面/, "Reversible"],
  [/全明星/, "All-Star"],
  [/特别版/, "Special Edition"],
  [/经典/, "Classic"],
  [/光版|光板/, "Blank"],
  [/口袋/, "Pocket"],
  [/训练/, "Training"],
  [/紧身/, "Compression"],
  [/速干/, "Quick-Dry"],
  [/加肥|大码/, "Plus Size"],
];

const TYPE_PATTERNS: Array<[RegExp, string]> = [
  [/套装/, "Set"],
  [/背心/, "Tank Top"],
  [/上衣/, "Top"],
  [/服/, "Jersey"],
];

const COLOR_PATTERNS: Array<[RegExp, string]> = [
  [/白色/, "White"],
  [/黑色/, "Black"],
  [/蓝色/, "Blue"],
  [/红色/, "Red"],
  [/紫色/, "Purple"],
  [/粉色|粉红/, "Pink"],
  [/绿色/, "Green"],
  [/黄色/, "Yellow"],
  [/灰色/, "Gray"],
  [/橙色/, "Orange"],
  [/藏青/, "Navy"],
  [/酒红/, "Wine Red"],
  [/迷彩/, "Camo"],
];

/**
 * Model code: "83612", "M8607", "036#", "113-230", "22-23".
 * Rejects digits fused into words ("76人", "22版") and season ranges
 * are only matched in the strict N-N form.
 */
const CODE_PATTERN =
  /(?<![A-Za-z0-9])(\d{2,3}-\d{2,3}|\d{2,5}[A-Za-z]?#?|[A-Za-z]{1,3}\d{2,5}[A-Za-z]?)(?![\d人版])/;

/**
 * Customer-facing style number: the OCR'd label code when available, else the
 * model code found in the original title, else the internal product id.
 * Kept separate from the internal id so pages never mix the two.
 */
export function styleCodeOf(
  rawName: string,
  fallbackId: string,
  labelCode?: string | null,
): string {
  if (labelCode) return labelCode;
  const codeMatch = cleanTitle(rawName).match(CODE_PATTERN);
  return codeMatch ? codeMatch[1].replace(/#$/, "") : fallbackId;
}

function cleanTitle(raw: string): string {
  return raw
    .replace(PARENS, " ")
    .replace(NOISE_TAIL, " ")
    .replace(OLD_STOCK, "$1")
    .replace(EMOJI_AND_SYMBOLS, " ")
    .replace(WHITESPACE, " ")
    .trim();
}

/**
 * Leading words derived from a Chinese image-label ("新公牛" → "New Bulls",
 * "热火城市版" → "Heat City Edition"). Returns "" when nothing maps cleanly.
 * Garbled OCR text and generic descriptors are ignored on purpose.
 */
function labelLead(labelZh: string): string {
  let text = labelZh.trim();

  // Plain English label text ("ROCKETS", "OKLYN")
  if (/^[A-Za-z\s]+$/.test(text)) {
    return titleCase(text);
  }

  const parts: string[] = [];
  if (/^新/.test(text)) parts.push("New");
  if (/^旧/.test(text)) parts.push("Classic");
  text = text.replace(/^新|^旧/, "");

  if (/城市版?$/.test(text)) {
    parts.push("City Edition");
    text = text.replace(/城市版?$/, "");
  }
  text = text.replace(/双插袋$/, "");

  const team =
    LABEL_EXTRA_TEAM.find(([zh]) => text.includes(zh))?.[1] ??
    TEAM_MAP.find(([zh]) => text.includes(zh))?.[1];
  if (team) parts.push(`${team} Style`);

  return parts.join(" ");
}

function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function englishName(
  rawName: string,
  categoryName: string,
  fallbackId: string,
  labelCode?: string | null,
  labelZh?: string | null,
): string {
  const cleaned = cleanTitle(rawName);

  // The printed label is the source of truth for the leading identifier:
  // prefer the OCR'd style code, then the translated Chinese label, and
  // only fall back to the title-derived code when no label was recognized.
  const lead =
    labelCode ??
    (labelZh ? labelLead(labelZh) : "") ??
    "";
  const codeMatch = cleaned.match(CODE_PATTERN);
  const code =
    lead.length > 0
      ? lead
      : codeMatch
        ? codeMatch[1].replace(/#$/, "")
        : `Style ${fallbackId}`;

  const brands = BRAND_MAP.filter(([pattern]) => pattern.test(cleaned)).map(
    ([, label]) => label,
  );

  // Skip title-derived team names when the label already provides one.
  const team =
    lead.length > 0
      ? undefined
      : TEAM_MAP.find(([zh]) => cleaned.includes(zh))?.[1];

  const hasAdult = /大装|成人/.test(cleaned);
  const hasKids = /童装|儿童|少儿/.test(cleaned);
  const audience =
    hasAdult && hasKids
      ? "Adult & Kids"
      : (AUDIENCE_PATTERNS.find(([pattern]) => pattern.test(cleaned))?.[1] ??
        "");

  const styles = STYLE_PATTERNS.filter(([pattern]) => pattern.test(cleaned))
    .map(([, label]) => label)
    .slice(0, 4);

  const type =
    TYPE_PATTERNS.find(([pattern]) => pattern.test(cleaned))?.[1] ??
    (hasWearToken(cleaned) ? "Jersey" : "");

  const color = COLOR_PATTERNS.find(([pattern]) => pattern.test(cleaned))?.[1];

  const parts = [
    code,
    brands.slice(0, 2).join(" "),
    team ? `${team} Style` : "",
    audience.length > 0 ? audience : "",
    ...styles,
    color ?? "",
    categoryName,
    type.length > 0 ? type : "",
  ].filter((part) => part.length > 0);

  return dedupeWords(parts.join(" "));
}

/** Collapse duplicated words ("New Bulls Bulls" → "New Bulls"). */
function dedupeWords(title: string): string {
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const word of title.split(" ")) {
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(word);
  }
  return kept.join(" ");
}

/** Titles ending in "...双面穿" describe a jersey without saying 服. */
function hasWearToken(text: string): boolean {
  return /穿/.test(text);
}
