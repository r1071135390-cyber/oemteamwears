import { articles as part1 } from "./part1";
import { articles as part2 } from "./part2";
import { articles as part3 } from "./part3";
import { articles as part4 } from "./part4";
import { articles as part5 } from "./part5";
import type { Article, ArticleCategory } from "./types";

export type { Article, ArticleCategory, ArticleImage } from "./types";
export { articleCategoryMeta } from "./types";

/** All resource articles, in canonical reading order (P3 content plan). */
export const articles: Article[] = [...part1, ...part2, ...part3, ...part4, ...part5];

const articleBySlug = new Map(articles.map((a) => [a.slug, a]));

export function getArticleBySlug(slug: string): Article | undefined {
  return articleBySlug.get(slug);
}

export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return articles.filter((a) => a.category === category);
}
