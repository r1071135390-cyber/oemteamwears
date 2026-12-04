/**
 * Legacy styles retired from the catalog on 2026-12-04 (ids 23–349). Their
 * URLs 301 to the category listing. Keep in sync when more are retired.
 */
const retiredProductSlugs = {
  basketball: ["23"],
  soccer: [
    "64", "255", "328", "329", "330", "331", "332", "333", "334", "335", "336",
    "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347",
    "348", "349",
  ],
  // badminton / table-tennis listings redirect to racket-sports, so go there.
  "racket-sports": [
    "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100", "101",
    "102", "103", "104", "105", "106", "107",
  ],
  sportswear: ["274", "275", "276", "277", "278", "279", "280"],
};
// `permanent: true` gives a 308 in Next 15; `statusCode: 301` is a real 301.
const racketRedirectSlugs = ["badminton", "table-tennis"];
const retiredProductRedirects = Object.entries(retiredProductSlugs).flatMap(
  ([category, ids]) =>
    ids.map((id) => ({
      source: `/products/${category}-${id}`,
      destination: `/${category}`,
      statusCode: 301,
    })),
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // /blog was never published; the content hub lives at /resources.
      { source: "/blog", destination: "/resources", permanent: true },
      { source: "/news", destination: "/resources", permanent: true },
      { source: "/blog/:slug", destination: "/resources", permanent: true },
      ...retiredProductRedirects,
      // Thin legacy listings consolidated into /racket-sports. Redirected here
      // so their page is never prerendered as a static file.
      ...[...racketRedirectSlugs].map((slug) => ({
        source: `/${slug}`,
        destination: "/racket-sports",
        statusCode: 301,
      })),
    ];
  },
};

export default nextConfig;
