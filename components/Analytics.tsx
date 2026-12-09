import Script from "next/script";

/** Google Analytics 4 measurement ID of the property "oemteamwears.com". */
const MEASUREMENT_ID = "G-FEBL81WE5E";

/**
 * Google tag for the whole site. Page views after a client-side navigation
 * are recorded by the stream's enhanced measurement.
 */
export default function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
