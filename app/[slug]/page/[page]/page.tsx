import type { Metadata } from "next";
import {
  listingMetadata,
  paginatedStaticParams,
  renderListing,
} from "../../listing";

export { paginatedStaticParams as generateStaticParams };

type PageProps = {
  params: Promise<{ slug: string; page: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, page } = await params;
  return listingMetadata(slug, page);
}

export default async function ListingPage({ params }: PageProps) {
  const { slug, page } = await params;
  return renderListing(slug, page);
}
