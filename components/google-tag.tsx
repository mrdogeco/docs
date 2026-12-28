import Script from "next/script"

const GOOGLE_ADS_ID = "AW-17777020666"

// Google Ads tag. The ID is public-facing (in any page's source once
// loaded), safe to hardcode, same as the Reddit pixel. Conversions are set
// up in Google Ads against this base tag.
export function GoogleTag() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
    </>
  )
}
