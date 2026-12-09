import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { InquiryProvider } from "@/components/InquiryProvider";
import FloatingContact from "@/components/FloatingContact";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
    url: SITE.url,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — custom team uniforms and sports apparel`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    logo: `${SITE.url}/logo.png`,
    telephone: "+8615024593988",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+8615024593988",
      contactType: "sales",
      email: SITE.email,
      availableLanguage: ["en", "zh"],
      hoursAvailable: "Mo-Sa 09:00-18:00",
    },
    parentOrganization: {
      "@type": "Organization",
      name: SITE.operator,
    },
    description: SITE.description,
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        <Analytics />
        <InquiryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingContact />
        </InquiryProvider>
      </body>
    </html>
  );
}
