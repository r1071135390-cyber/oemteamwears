import type { Metadata } from "next";
import { generateStaticParams, listingMetadata, renderListing } from "./listing";

// Page 1 of every listing; pages 2..N live at app/[slug]/page/[page].
export { generateStaticParams };

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return listingMetadata(slug);
}

export default async function ListingPage({ params }: PageProps) {
  const { slug } = await params;
  return renderListing(slug);
}
