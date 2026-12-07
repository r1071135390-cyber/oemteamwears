import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/listing";

export const metadata: Metadata = {
  title: "Request a Teamwear Quote",
  description:
    "Send your sport, quantity, sizes and deadline. Get a quote and design mock-up before production.",
  alternates: { canonical: "/inquiry" },
};

export default function InquiryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Request a quote", href: "/inquiry" },
        ]}
      />
      {children}
    </>
  );
}
