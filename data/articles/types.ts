export type ArticleCategory =
  | "buying-guides"
  | "fabrics-processes"
  | "sport-guides"
  | "case-studies";

export type ArticleImage = {
  /** Site-relative path, e.g. /images/products/... (all article images are 800x800). */
  src: string;
  /** Descriptive alt text. */
  alt: string;
  /** Visible caption under the image; may contain [label](href) links. */
  caption?: string;
};

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: ArticleImage;
};

export type Article = {
  slug: string;
  category: ArticleCategory;
  /** Visible H1 on the article page. */
  title: string;
  /** Lead image shown above the quick answer; also used for og:image and JSON-LD. */
  hero?: ArticleImage;
  /** 50-60 characters; " | OEM Teamwears" is appended by the page template. */
  seoTitle: string;
  /** 140-160 characters. */
  metaDescription: string;
  /** 60-80 word conclusion block shown at the top of the article. */
  quickAnswer: string;
  /**
   * Main body, 1200-2000 words across all sections. Paragraphs, bullets and
   * captions may embed links as [label](href); site-relative hrefs render as
   * internal links, absolute http(s) hrefs as external links in a new tab.
   */
  sections: ArticleSection[];
  /** 3-5 items; also emitted as FAQPage JSON-LD. */
  faqs: { q: string; a: string }[];
  /** >= 3 internal links to real site pages. */
  internalLinks: { href: string; label: string }[];
  keywords: string[];
  datePublished: string;
};

export const articleCategoryMeta: Record<
  ArticleCategory,
  { label: string; blurb: string }
> = {
  "buying-guides": {
    label: "Buying Guides",
    blurb: "Ordering, quantities, costs and lead times explained before you commit.",
  },
  "fabrics-processes": {
    label: "Fabrics & Processes",
    blurb: "Decoration methods, artwork rules and how each technique suits team kits.",
  },
  "sport-guides": {
    label: "Sport Guides",
    blurb: "Per-sport kit advice for basketball, soccer and beyond.",
  },
  "case-studies": {
    label: "Examples & Planning",
    blurb: "Worked examples that walk a real-size team order through our process.",
  },
};
