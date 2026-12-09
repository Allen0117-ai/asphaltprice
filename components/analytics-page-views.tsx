"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";

export function AnalyticsPageViews({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) window.asphaltAnalytics?.trackPageView(pathname);
  }, [pathname]);

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
      onReady={() => window.asphaltAnalytics?.startMeasurement()}
    />
  );
}
