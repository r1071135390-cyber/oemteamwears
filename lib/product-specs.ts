import type { Product } from "./types";
import { sportPages, typePageBySlug } from "./taxonomy";
import { categoryListing } from "./data";

/**
 * Per-product specification rows and FAQs for the product detail page.
 *
 * Every attribute is read from the public English name (nameEn), which was
 * itself derived from the supplier's Chinese title. No fabric composition,
 * certification or size-chart claims are invented here. The only business
 * figures used are the approved ones: MOQ from 10 pcs per style, lead time
 * from 15 days, quotation within one working day.
 */

export type SpecRow = { label: string; value: string; href?: string };
export type ProductFaq = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const GARMENTS = [
  "5-Piece Compression Set",
  "Racerback Tank Top",
  "Compression Tank Top",
  "Sleeveless Jersey",
  "Compression Pants",
  "Goalkeeper Shorts",
  "Goalkeeper Jersey",
  "Goalkeeper Jersey Set",
  "Referee Jersey Set",
  "Goalkeeper Pants",
  "Referee Shorts",
  "Compression Set",
  "Knee-Length Pants",
  "3/4 Length Pants",
  "Compression Top",
  "Goalkeeper Set",
  "Sleeveless Top",
  "Shooting Shirt",
  "Towel Wristband",
  "Accessories Set",
  "Shin Guard Inserts",
  "Goalkeeper Gloves",
  "Shin Guards",
  "Uniform Set",
  "Referee Set",
  "Referee Pants",
  "Referee Jersey",
  "Training Jersey",
  "Training Top",
  "Windbreaker",
  "Sweatshirt",
  "Polo Shirt",
  "Racerback Top",
  "Long Pants",
  "Hoodie",
  "Tank Top",
  "Shorts",
  "Jacket",
  "T-Shirt",
  "Jersey",
  "Pants",
  "Skirt",
  "Socks",
  "Top",
].sort((a, b) => b.length - a.length);

export const TANK_GARMENTS = new Set([
  "Tank Top",
  "Racerback Tank Top",
  "Sleeveless Jersey",
  "Sleeveless Top",
  "Racerback Top",
  "Compression Tank Top",
]);

const COLORS = [
  "White",
  "Red",
  "Black",
  "Blue",
  "Green",
  "Purple",
  "Yellow",
  "Gold",
  "Gray",
  "Pink",
  "Orange",
];

const SOCK_LENGTHS: [string, string][] = [
  ["Over-Calf", "Over-calf"],
  ["Ankle", "Ankle"],
  ["Crew", "Crew"],
  ["Short", "Short"],
];

const GUIDE_BY_SPORT: Record<string, { href: string; label: string }> = {
  basketball: {
    href: "/resources/custom-basketball-uniform-guide",
    label: "Basketball uniform guide",
  },
  soccer: {
    href: "/resources/custom-soccer-kits-buyers-guide",
    label: "Soccer kit buyer's guide",
  },
  volleyball: {
    href: "/resources/custom-volleyball-uniforms-guide",
    label: "Volleyball uniform guide",
  },
};

function escapeRe(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function baseNameOf(product: Product): string {
  return product.nameEn.replace(/^Custom /, "").split(" – Style ")[0];
}

export function garmentOf(base: string): { name: string; lower: string } {
  // "… Polo Shirt Set" etc. — a set suffix added to a single-garment name.
  const setMatch = base.match(/^(.+) Set$/);
  const single = GARMENTS.find((g) => base.endsWith(g));
  const setSingle = setMatch && GARMENTS.find((g) => setMatch[1].endsWith(g));
  const name = single ?? (setSingle ? `${setSingle} Set` : null) ?? "item";
  const lower =
    name === "3/4 Length Pants" ? "3/4-length pants" : name.toLowerCase();
  return { name, lower };
}

function phraseIn(base: string, phrase: string): boolean {
  return new RegExp(`(^|\\s)${escapeRe(phrase)}(?=\\s|$)`).test(base);
}

export function getProductSpecs(product: Product): SpecRow[] {
  const base = baseNameOf(product);
  const has = (phrase: string) => phraseIn(base, phrase);
  const garment = garmentOf(base);

  const rows: SpecRow[] = [{ label: "Style No.", value: product.styleCode }];

  const sport = sportPages.find((s) => s.slug === product.sportSlug);
  if (sport) {
    rows.push({ label: "Sport", value: sport.name, href: `/${sport.slug}` });
  } else {
    const listing = categoryListing(product.categorySlug);
    rows.push({ label: "Category", value: listing.name, href: listing.href });
  }

  const type = product.typeSlug ? typePageBySlug.get(product.typeSlug) : undefined;
  if (type) {
    rows.push({ label: "Product type", value: type.name, href: `/${type.slug}` });
  }
  rows.push({ label: "Garment", value: garment.name });

  if (has("Long Sleeve")) rows.push({ label: "Sleeve", value: "Long sleeve" });
  else if (has("Short Sleeve")) rows.push({ label: "Sleeve", value: "Short sleeve" });
  else if (TANK_GARMENTS.has(garment.name))
    rows.push({ label: "Sleeve", value: "Sleeveless" });

  if (has("Half-Zip")) rows.push({ label: "Closure", value: "Half-zip" });
  else if (has("Full-Zip")) rows.push({ label: "Closure", value: "Full-zip" });
  if (has("Hooded") || garment.name === "Hoodie")
    rows.push({ label: "Hood", value: "Hooded" });

  if (has("Reversible")) rows.push({ label: "Construction", value: "Reversible" });
  if (has("Slim Fit")) rows.push({ label: "Fit", value: "Slim Fit (narrow-shoulder cut)" });

  if (has("Home & Away")) rows.push({ label: "Version", value: "Home and away" });
  else if (has("Home")) rows.push({ label: "Version", value: "Home" });
  else if (has("Away")) rows.push({ label: "Version", value: "Away" });
  if (has("Blank")) rows.push({ label: "Version", value: "Blank (no team branding)" });

  const color = COLORS.find((c) => has(c));
  if (color) rows.push({ label: "Color shown", value: color });

  if (has("Double Pocket")) rows.push({ label: "Pockets", value: "Two" });
  else if (has("Single Pocket")) rows.push({ label: "Pockets", value: "One" });

  if (has("Fleece-Lined")) rows.push({ label: "Fabric note", value: "Fleece-lined" });
  if (has("Quick-Dry")) rows.push({ label: "Fabric note", value: "Quick-dry" });
  if (has("Woven")) rows.push({ label: "Fabric note", value: "Woven" });

  if (has("Youth & Adult")) rows.push({ label: "Age group", value: "Youth and adult" });
  else if (has("Youth")) rows.push({ label: "Age group", value: "Youth" });
  else if (has("Adult")) rows.push({ label: "Age group", value: "Adult" });
  if (has("Women's")) rows.push({ label: "Cut", value: "Women's" });

  if (garment.name === "Socks") {
    const length = SOCK_LENGTHS.find(([word]) => has(word));
    if (length) rows.push({ label: "Sock length", value: length[1] });
    if (has("Striped")) rows.push({ label: "Pattern", value: "Striped" });
  }

  const options = product.colorways?.length ?? 0;
  if (options > 1) {
    rows.push({ label: "Reference colorways", value: `${options} options shown` });
  }

  rows.push(
    {
      label: "Sizing",
      value:
        "Per-player sizes from your roster; youth and adult sizes can be mixed in one order. Size chart confirmed with your quotation.",
    },
    { label: "Minimum order", value: "From 10 pieces per style" },
    {
      label: "Production",
      value: "Made to order, from 15 days; schedule confirmed with your quotation",
    },
    {
      label: "Customization",
      value:
        "Team colors, club and school logos, player names and numbers, sponsor graphics",
      href: "/customization",
    },
  );

  return rows;
}

export function getProductFaqs(product: Product): ProductFaq[] {
  const base = baseNameOf(product);
  const has = (phrase: string) => phraseIn(base, phrase);
  const garment = garmentOf(base);
  const code = product.styleCode;
  const g = garment.lower;
  const options = product.colorways?.length ?? 0;
  const guide = product.sportSlug ? GUIDE_BY_SPORT[product.sportSlug] : undefined;

  const faqs: ProductFaq[] = [
    {
      q: `Can Style ${code} be customized with our team colors, logo and player names?`,
      a: `Yes. Style ${code} is made to order. We produce the ${g} in your team colors and add your club or school crest, sponsor logos, player names and numbers. You approve a digital mock-up before production starts.`,
      link: { href: "/customization", label: "Customization options" },
    },
    {
      q: `What is the minimum order quantity for Style ${code}?`,
      a: `Orders for Style ${code} start from 10 pieces per style. Sizes can be mixed within the minimum, so youth and adult players can be included in the same order.`,
      link: {
        href: "/resources/teamwear-moq-explained-10-pieces",
        label: "How the 10-piece MOQ works",
      },
    },
    {
      q: `How long does it take to produce Style ${code}?`,
      a: `Production lead time is from 15 days, depending on quantity and the level of customization. We confirm the exact schedule with your quotation, which you receive within one working day.`,
      link: {
        href: "/resources/teamwear-lead-times-season-deadline",
        label: "Lead times and season deadlines",
      },
    },
  ];

  if (options > 1) {
    faqs.push({
      q: `How many color options does Style ${code} have?`,
      a: `The gallery shows ${options} reference color and style options for Style ${code}. Because the ${g} is made to order, we match your own team colors rather than limiting you to the options shown.`,
      link: { href: "/customization/custom-team-colors", label: "Custom team colors" },
    });
  } else {
    faqs.push({
      q: `Can we order Style ${code} in our own colors?`,
      a: `Yes. Style ${code} is produced to order, so the ${g} can be made in your team colors even if they differ from the color shown in the photo.`,
      link: { href: "/customization/custom-team-colors", label: "Custom team colors" },
    });
  }

  let attribute: ProductFaq | undefined;
  if (has("Home & Away")) {
    attribute = {
      q: `Does Style ${code} come in home and away versions?`,
      a: `Yes. Style ${code} is designed with home and away versions, so both kits can be ordered together in one production run.`,
    };
  } else if (has("Reversible")) {
    attribute = {
      q: `Is Style ${code} reversible?`,
      a: `Yes. Style ${code} is a two-sided style, so one garment gives you two looks. Each side can carry its own colors, crest and numbers.`,
    };
  } else if (has("Blank")) {
    attribute = {
      q: `Can we order Style ${code} blank, without logos or numbers?`,
      a: `Yes. Style ${code} is listed as a blank style, so it can be produced without branding. Logos, player names and numbers can be added whenever you need them.`,
    };
  } else if (has("Home")) {
    attribute = {
      q: `Is Style ${code} a home kit?`,
      a: `Yes. Style ${code} is the home version of this design. The same template can be produced in a contrasting away colorway within the same order.`,
    };
  } else if (has("Away")) {
    attribute = {
      q: `Is Style ${code} an away kit?`,
      a: `Yes. Style ${code} is the away version of this design. The same template can be produced in a home colorway within the same order.`,
    };
  } else if (has("Long Sleeve")) {
    attribute = {
      q: `Is Style ${code} available with long sleeves?`,
      a: `Yes. Style ${code} is a long-sleeve version of this ${g}. If your players prefer short sleeves, browse the ${product.categoryName} category for other versions of the style.`,
    };
  } else if (has("Half-Zip") || has("Full-Zip")) {
    const zip = has("Half-Zip") ? "half-zip" : "full-zip";
    attribute = {
      q: `Does Style ${code} have a ${zip} opening?`,
      a: `Yes. Style ${code} has a ${zip} front opening on the ${g}.`,
    };
  } else if (has("Hooded") || garment.name === "Hoodie") {
    attribute = {
      q: `Is Style ${code} hooded?`,
      a: `Yes. Style ${code} is a hooded ${g}. The hood, body and sleeves can all be produced in your team colors.`,
    };
  } else if (TANK_GARMENTS.has(garment.name)) {
    attribute = {
      q: `Is Style ${code} sleeveless?`,
      a: `Yes. Style ${code} is a sleeveless ${g}, cut for a full range of movement around the shoulders.`,
    };
  } else if (has("Youth & Adult")) {
    attribute = {
      q: `Is Style ${code} available in both youth and adult sizes?`,
      a: `Yes. Style ${code} is offered in youth and adult sizes, and both can be combined in one order with per-player sizing taken from your roster.`,
      link: {
        href: "/resources/mixed-size-team-orders-youth-adult",
        label: "Mixed-size team orders",
      },
    };
  } else if (has("Slim Fit")) {
    attribute = {
      q: `How does the Slim Fit of Style ${code} fit?`,
      a: `Style ${code} has a narrow-shoulder, slim-fit cut. If your players prefer a looser fit, send your roster and we will advise on sizing with your quotation.`,
    };
  } else if (has("Fleece-Lined")) {
    attribute = {
      q: `Is Style ${code} fleece-lined?`,
      a: `Yes. Style ${code} is listed as fleece-lined, which makes it suitable for colder training days and outdoor wear.`,
    };
  } else if (has("Double Pocket") || has("Single Pocket")) {
    const count = has("Double Pocket") ? "two pockets" : "one pocket";
    attribute = {
      q: `Does Style ${code} have pockets?`,
      a: `Yes. Style ${code} is listed with ${count} on the ${g}.`,
    };
  } else if (garment.name === "Socks") {
    const length = SOCK_LENGTHS.find(([word]) => has(word));
    attribute = {
      q: length
        ? `What length are the Style ${code} socks?`
        : `Can the Style ${code} socks be ordered for the whole team?`,
      a: length
        ? `Style ${code} socks come in ${length[1].toLowerCase()} length. They can be added to a team uniform order so the whole squad is dressed consistently.`
        : `Yes. Style ${code} socks can be added to a team uniform order so the whole squad is dressed consistently.`,
    };
  } else if (has("Women's")) {
    attribute = {
      q: `Is Style ${code} a women's style?`,
      a: `Yes. Style ${code} is a women's ${g}. It can be ordered on its own or combined with other styles in one team order.`,
    };
  }

  faqs.push(
    attribute ?? {
      q: `Can youth and adult sizes be mixed in one order of Style ${code}?`,
      a: `Yes. Each piece is produced to the size list you provide, so youth and adult sizes can be combined in a single order of Style ${code} as long as the total reaches the 10-piece minimum.`,
      link: {
        href: "/resources/mixed-size-team-orders-youth-adult",
        label: "Mixed-size team orders",
      },
    },
  );

  faqs.push({
    q: `How do we submit sizes and player details for Style ${code}?`,
    a: `Use the order form on this page to enter quantities per size, or upload a roster listing each player's name, number and size. We produce Style ${code} to your list rather than to fixed size runs.`,
    link: {
      href: "/customization/team-roster-ordering",
      label: "Roster ordering guide",
    },
  });

  if (guide) {
    faqs[4] = { ...faqs[4], link: faqs[4].link ?? guide };
  }

  return faqs;
}
