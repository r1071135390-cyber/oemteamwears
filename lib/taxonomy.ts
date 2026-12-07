import taxonomyData from "@/data/product-taxonomy.json";
import type { Category } from "./types";

/**
 * Per-product taxonomy imported from the consultant handoff
 * (OEMTeamwears_Developer_Handoff_Optimized_V2.xlsx / 01_Product_Master).
 * Keyed by internal product id.
 */
export type TaxonomyRecord = {
  sport: string;
  sportSlug: string | null;
  /** Extra sports for multi-sport styles; empty/absent = sportSlug only. */
  sportSlugs?: string[] | null;
  type: string;
  typeSlug: string | null;
  status: "Confirmed" | "Needs Review";
  nameEn: string | null;
  seoTitle: string | null;
  metaDescription: string | null;
  keyword: string | null;
};

const raw = (
  taxonomyData as unknown as { products: Record<string, TaxonomyRecord> }
).products;

const taxonomyById = new Map(Object.entries(raw));

export function taxonomyOf(id: string): TaxonomyRecord | undefined {
  return taxonomyById.get(id);
}

export function isConfirmed(id: string): boolean {
  return taxonomyById.get(id)?.status === "Confirmed";
}

/**
 * Public sport pages — 02_Taxonomy_Standards. Only sports that received at
 * least one Confirmed assignment are exposed as pages; sub-sports
 * (badminton / table tennis / tennis / pickleball) are NOT published because
 * the source data never confirmed them (they stay on legacy pages).
 */
export const sportPages: Category[] = [
  {
    slug: "basketball",
    name: "Basketball",
    zh: "篮球系列",
    description:
      "Custom basketball uniforms, jerseys and shorts built for club, school and pro-level play.",
  },
  {
    slug: "soccer",
    name: "Soccer",
    zh: "足球系列",
    description:
      "Custom soccer kits and team uniforms — match jerseys, full sets and training wear with sublimated team prints.",
  },
  {
    slug: "volleyball",
    name: "Volleyball",
    zh: "排球系列",
    description:
      "Lightweight custom volleyball uniforms and jerseys designed for quick movement and long rallies.",
  },
  {
    slug: "racket-sports",
    name: "Racket Sports",
    zh: "乒羽网系列",
    description:
      "Badminton, table tennis and tennis teamwear made with breathable performance fabrics.",
  },
  {
    slug: "running",
    name: "Running",
    zh: "健跑系列",
    description:
      "Custom running apparel — singlets, shirts and shorts engineered for moisture control and freedom of movement.",
  },
  {
    slug: "track-field",
    name: "Track & Field",
    zh: "田径系列",
    description:
      "Custom track and field uniforms — athletics singlets and competition wear for sprinters, jumpers and relay teams.",
  },
  {
    slug: "rowing",
    name: "Rowing",
    zh: "赛艇系列",
    description:
      "Custom rowing apparel — rowing suits and team jerseys with quick-dry performance fabrics.",
  },
];

/** Sport SEO per 03_SEO_Page_Plan (P1/P2 pages). */
export const sportSeo: Record<
  string,
  { title: string; description: string }
> = {
  basketball: {
    title: "Custom Basketball Uniforms for Teams & Schools",
    description:
      "Custom basketball uniforms for teams, schools and clubs — uniform sets, jerseys and shorts in your team colors with player names and numbers. Mock-up first.",
  },
  soccer: {
    title: "Custom Soccer Kits & Team Uniforms",
    description:
      "Custom soccer kits for clubs and schools — match jerseys, goalkeeper editions and training wear produced in your team colors with crest, names and numbers.",
  },
  volleyball: {
    title: "Custom Volleyball Uniforms & Jerseys",
    description:
      "Custom volleyball uniforms and jerseys for teams, schools and clubs — lightweight, quick-dry court styles with your crest, libero editions, names and numbers.",
  },
  "racket-sports": {
    title: "Custom Badminton, Table Tennis & Tennis Apparel",
    description:
      "Custom racket sports apparel for clubs and school programs — badminton, table tennis and tennis teamwear in breathable performance fabrics with your club crest.",
  },
  running: {
    title: "Custom Running Apparel & Club Singlets",
    description:
      "Custom running apparel for clubs and events — singlets, training tops, shorts and club jackets with your logo, optional member names and event artwork.",
  },
  "track-field": {
    title: "Custom Track & Field Uniforms",
    description:
      "Custom track and field uniforms for schools and clubs — athletics singlets, competition shorts and team tracksuits produced to each athlete's size.",
  },
  rowing: {
    title: "Custom Rowing Apparel & Team Suits",
    description:
      "Custom rowing suits and team apparel for clubs and school boat programs — quick-dry fabrics, full club graphics and sizing produced to your squad list.",
  },
};

/**
 * Product-type pages — 02_Taxonomy_Standards approved URLs (top-level).
 * Pages with zero Confirmed products render but stay noindex.
 */
export type TypePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
};

export const typePages: TypePage[] = [
  {
    slug: "team-sets",
    name: "Team Sets",
    title: "Custom Team Uniform Sets",
    description:
      "Coordinated multi-piece team kits — matching jerseys and bottoms produced to your colors, crest, names and numbers.",
  },
  {
    slug: "team-jerseys",
    name: "Team Jerseys",
    title: "Custom Team Jerseys",
    description:
      "Custom team jerseys for every sport — single-top styles produced in your team colors with player names and numbers.",
  },
  {
    slug: "training-wear",
    name: "Training Wear",
    title: "Custom Team Training Wear",
    description:
      "Custom training wear for drills, sessions and pre-season — shirts and bibs designed for daily team use.",
  },
  {
    slug: "sports-shorts",
    name: "Sports Shorts",
    title: "Custom Team Sports Shorts",
    description:
      "Custom sports shorts to pair with any jersey style — produced in your colors with per-player sizing.",
  },
  {
    slug: "sports-pants",
    name: "Sports Pants",
    title: "Custom Team Sports Pants",
    description:
      "Custom sports pants for training and warm-up — produced in your team colors with optional player names.",
  },
  {
    slug: "team-polos",
    name: "Team Polos",
    title: "Custom Team Polos",
    description:
      "Collared team polos for clubs, staff and travel days — embroidered or printed with your crest.",
  },
  {
    slug: "sports-singlets",
    name: "Sports Singlets",
    title: "Custom Sports Singlets",
    description:
      "Sleeveless sports singlets for running, athletics and training — produced to your team identity.",
  },
  {
    slug: "team-jackets",
    name: "Team Jackets",
    title: "Custom Team Jackets",
    description:
      "Team jackets and warm-up outerwear for bench, travel and cold-season training — with your crest and colors.",
  },
  {
    slug: "hoodies-sweatshirts",
    name: "Hoodies & Sweatshirts",
    title: "Custom Team Hoodies",
    description:
      "Team hoodies and sweatshirts for clubs, events and winter seasons — bold crest placement, name printing optional.",
  },
  {
    slug: "sports-t-shirts",
    name: "Sports T-Shirts",
    title: "Custom Sports T-Shirts",
    description:
      "Custom sports t-shirts for teams, training and events — printed with your logo, names and numbers.",
  },
  {
    slug: "tracksuits",
    name: "Tracksuits",
    title: "Custom Team Tracksuits",
    description:
      "Coordinated team tracksuit sets — top and bottom produced in your colors for warm-up and travel.",
  },
  {
    slug: "accessories",
    name: "Accessories",
    title: "Custom Team Accessories",
    description:
      "Custom team accessories — captain armbands, socks, shin guards, goalkeeper gloves and wristbands made to order with your team colors and logo. Mock-up first.",
  },
];

export const typePageBySlug = new Map(
  typePages.map((page): [string, TypePage] => [page.slug, page]),
);

/**
 * Thin legacy category slugs that 301 to the parent racket-sports page.
 * They stay routable through app/[slug] but are never listed in the sitemap.
 */
export const racketRedirectSlugs = new Set(["badminton", "table-tennis"]);

/** Legacy category slugs that are not taxonomy sport pages. */
export const legacyCategorySlugs = new Set(["sportswear", "family"]);
