import Script from "next/script";

export interface PlausibleAnalyticsProps {
  scriptSrc: string;
}

export function PlausibleAnalytics({ scriptSrc }: PlausibleAnalyticsProps) {
  return (
    <>
      <Script id="plausible-initialization" strategy="afterInteractive">
        {`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};window.plausible.init=window.plausible.init||function(options){window.plausible.o=options||{}};window.plausible.init({autoCapturePageviews:false});`}
      </Script>
      <Script src={scriptSrc} strategy="afterInteractive" />
    </>
  );
}
