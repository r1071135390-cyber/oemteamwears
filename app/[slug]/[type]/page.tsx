import type { Metadata } from "next";
import { comboMetadata, generateStaticParams, renderCombo } from "./listing";

// Page 1 of every combo listing; pages 2..N live at app/[slug]/[type]/page/[page].
export { generateStaticParams };

type PageProps = {
  // Nested under app/[slug] — the first dynamic segment must keep the same
  // param name as the parent route, or Next's route table fails at runtime.
  params: Promise<{ slug: string; type: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, type } = await params;
  return comboMetadata(slug, type);
}

export default async function ComboPage({ params }: PageProps) {
  const { slug, type } = await params;
  return renderCombo(slug, type);
}
