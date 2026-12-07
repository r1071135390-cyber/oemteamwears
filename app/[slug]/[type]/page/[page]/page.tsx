import type { Metadata } from "next";
import {
  comboMetadata,
  paginatedStaticParams,
  renderCombo,
} from "../../listing";

export { paginatedStaticParams as generateStaticParams };

type PageProps = {
  // Nested under app/[slug] — the first dynamic segment must keep the same
  // param name as the parent route, or Next's route table fails at runtime.
  params: Promise<{ slug: string; type: string; page: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, type, page } = await params;
  return comboMetadata(slug, type, page);
}

export default async function ComboPage({ params }: PageProps) {
  const { slug, type, page } = await params;
  return renderCombo(slug, type, page);
}
