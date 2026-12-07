import type { Category } from "./types";

export const SITE = {
  name: "OEM Teamwears",
  shortName: "OEM",
  tagline: "Custom Teamwear for Teams, Schools, Clubs & Organizations",
  description:
    "Quality team uniforms, training wear and sports apparel for schools, clubs, academies, events and organizations. Choose from our existing styles or bring us your own design — customize colors, logos, player names and numbers.",
  url: "https://www.oemteamwears.com",
  email: "ramon@oemteamwears.com",
  operator: "Yiwu Home Dome Commodity Manufacturing Co., Ltd.",
  phone: "+86 15024593988",
  phoneHref: "tel:+8615024593988",
  whatsappHref: "https://wa.me/8615024593988",
  businessHours: "Monday–Saturday, 09:00–18:00 (GMT+8)",
  responsePromise: "quotations answered within one working day",
};

export const categories: Category[] = [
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
      "Match-day football kits and training sets with sublimated team prints and quick-dry fabrics.",
  },
  {
    slug: "volleyball",
    name: "Volleyball",
    zh: "排球系列",
    description:
      "Lightweight volleyball jerseys designed for quick movement and long rallies.",
  },
  {
    slug: "badminton",
    name: "Badminton",
    zh: "羽毛球系列",
    description:
      "Breathable badminton jerseys and sets built for fast footwork and long rallies.",
  },
  {
    slug: "table-tennis",
    name: "Table Tennis",
    zh: "乒乓球系列",
    description:
      "Lightweight table tennis apparel with quick-dry fabrics for club and school play.",
  },
  {
    slug: "racket-sports",
    name: "Racket Sports",
    zh: "乒羽网系列",
    description:
      "Badminton, table tennis and tennis apparel made with breathable performance fabrics.",
  },
  {
    slug: "running",
    name: "Running",
    zh: "健跑系列",
    description:
      "Running and jogging sets engineered for moisture control and freedom of movement.",
  },
  {
    slug: "track-field",
    name: "Track & Field",
    zh: "田径系列",
    description:
      "Track and field kits for sprinters, jumpers and relay teams who need speed and comfort.",
  },
  {
    slug: "sportswear",
    name: "Sportswear",
    zh: "运动休闲",
    description:
      "Everyday sports leisurewear, warm-up pieces and off-court essentials for teams and fans.",
  },
  {
    slug: "rowing",
    name: "Rowing",
    zh: "赛艇系列",
    description:
      "Rowing team jerseys with bold graphics and quick-dry performance fabrics for training and race days.",
  },
  {
    slug: "family",
    name: "Family & Kids",
    zh: "亲子系列",
    description:
      "Matching family and kids sets for weekend sport, school events and outdoor days.",
  },
];

export const categoryByZh = new Map(
  categories.map((c): [string, Category] => [c.zh, c]),
);
export const categoryBySlug = new Map(
  categories.map((c): [string, Category] => [c.slug, c]),
);
