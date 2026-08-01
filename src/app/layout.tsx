import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Allura, Montserrat } from "next/font/google";

import { businessConfig } from "@/content";
import { Analytics } from "@/components/analytics";
import {
  AnnouncementBar,
  MobileConversionBar,
  PlaceholderModeBanner,
  SiteFooter,
  SiteHeader,
} from "@/components/layout";
import { SkipLink } from "@/components/ui";
import { JsonLd } from "@/components/seo";
import { getBrandStyleProperties } from "@/lib/brand-styles";
import { createRootMetadata } from "@/lib/metadata";
import { createLocalBusinessJsonLd } from "@/lib/structured-data";

import "./globals.css";

export const metadata: Metadata = createRootMetadata();

const montserrat = Montserrat({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const allura = Allura({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-allura",
  weight: "400",
});

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      className={`${montserrat.variable} ${allura.variable}`}
      data-scroll-behavior="smooth"
      lang={businessConfig.seo.locale.replace("_", "-")}
    >
      <body style={getBrandStyleProperties(businessConfig.branding)}>
        <Analytics />
        <JsonLd data={createLocalBusinessJsonLd(businessConfig)} />
        <SkipLink />
        <PlaceholderModeBanner
          enabled={businessConfig.contentStatus === "placeholder"}
        />
        <AnnouncementBar config={businessConfig} />
        <SiteHeader config={businessConfig} />
        <MobileConversionBar config={businessConfig} />
        {children}
        <SiteFooter config={businessConfig} />
      </body>
    </html>
  );
}
