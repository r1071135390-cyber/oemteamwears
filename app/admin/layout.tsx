import type { Metadata } from "next";

// /admin is disallowed in robots.txt and carries no content for search engines.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
