import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createAnalyticsBootstrap, ga4MeasurementId } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  icons: {
    icon: siteConfig.icon,
    apple: siteConfig.icon
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  other: {
    "msvalidate.01": "960C876F79F33F87F44D3B09D2E5E910"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {ga4MeasurementId && (
          <>
            <Script id="asphaltprice-ga4-consent" strategy="beforeInteractive">
              {createAnalyticsBootstrap(ga4MeasurementId)}
            </Script>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
            />
          </>
        )}
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter analyticsEnabled={Boolean(ga4MeasurementId)} />
      </body>
    </html>
  );
}
