import Script from "next/script";

/**
 * Google Tag Manager + Google Analytics 4, from Emmerce SEO (2026-12-01).
 *
 * GTM uses Google's standard container snippet. GA4 is a measurement id
 * (G-…), which loads from gtag/js with a `config` call — not from gtm.js, as
 * the snippet that was sent had it. If GA4 is ALSO added as a tag inside the
 * GTM container, remove one of the two or page views are counted twice.
 *
 * Google Ads (AW-…, 2026-12-02) shares the same gtag.js: one more `config`
 * call. The snippet sent for it also loaded gtm.js with no `config`, which
 * would have tracked nothing.
 */
const GTM_ID = "GTM-WXJJJTQS";
const GA4_ID = "G-HF6LHS7E18";
const ADS_ID = "AW-933217782";

export function AnalyticsHead() {
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');gtag('config','${ADS_ID}');`}
      </Script>
    </>
  );
}

/** GTM's no-JavaScript fallback; goes first inside <body>. */
export function AnalyticsNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
