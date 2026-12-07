export type RawProduct = {
  id: string;
  name: string;
  image: string;
  url: string;
  categories: string[];
  /** 款号 — OCR 自产品图片右下角标签 (null = 标签缺失或无款号) */
  labelCode: string | null;
  /** 图片标签上的纯中文文字 (如 "新公牛"), labelCode 为空时作为标题开头词 */
  labelZh: string | null;
  /** 画廊/颜色变体多图 (本地路径, 已抹除中文); 缺失 = 中文站无数据或单图产品 */
  images?: string[];
  /** 颜色选项图 (单件展示, 无拼图分隔线) */
  colorways?: string[];
  /** 详情拼图 (多格拼接细节图) */
  details?: string[];
};

export type Category = {
  slug: string;
  name: string;
  zh: string;
  description: string;
};

export type Product = RawProduct & {
  slug: string;
  nameEn: string;
  /** Customer-facing style number (labelCode ?? title code ?? id). */
  styleCode: string;
  categorySlug: string;
  categoryName: string;
  categoryZh: string;
  /** Consultant taxonomy (01_Product_Master): null = sport not confirmed. */
  sportSlug: string | null;
  /** Every sport page this product is listed on (includes sportSlug). */
  sportSlugs: string[];
  productType: string;
  /** null = product type not confirmed (no public type page). */
  typeSlug: string | null;
  migrationStatus: "Confirmed" | "Needs Review";
  /** SEO fields imported from the handoff sheet (null = use generated). */
  seoTitle: string | null;
  seoDescription: string | null;
};
