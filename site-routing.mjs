export const ga4BuildVariable = "NEXT_PUBLIC_GA4_MEASUREMENT_ID";

export function getGa4MeasurementId(environment = process.env) {
  const id = environment[ga4BuildVariable];
  if (!id) return undefined;
  if (!/^G-[A-Z0-9]{10}$/.test(id) || id.length !== 12) {
    throw new Error(`${ga4BuildVariable} must be a GA4 measurement ID (G- followed by 10 uppercase letters or digits).`);
  }
  return id;
}

export function securityHeaders(isDevelopment, ga4Enabled = false) {
  const ga4Tag = ga4Enabled ? " https://www.googletagmanager.com" : "";
  const ga4Collect = ga4Enabled ? " https://*.google-analytics.com" : "";
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}${ga4Tag}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${ga4Tag}${ga4Collect}`,
    "font-src 'self' data:",
    `connect-src 'self'${isDevelopment ? " ws: wss:" : ""}${ga4Tag}${ga4Collect}${ga4Enabled ? " https://www.google.com" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join("; ");

  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
  ];
}

export const redirects = [
  {
    source: "/asphalt-driveway-estimate",
    destination: "https://www.asphaltprice.com/asphalt-driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/blacktop-driveway-cost-estimator",
    destination: "https://www.asphaltprice.com/asphalt-driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/asphalt-price-per-ton-near-me",
    destination: "https://www.asphaltprice.com/asphalt-prices-by-state",
    permanent: true
  },
  {
    source: "/asphalt-driveway-cost-calculator-0",
    destination: "https://www.asphaltprice.com/asphalt-driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/asphalt-tonnage-calculator-1",
    destination: "https://www.asphaltprice.com/asphalt-tonnage-calculator",
    permanent: true
  },
  {
    source: "/how-much-asphalt-do-i-need-2",
    destination: "https://www.asphaltprice.com/how-much-asphalt-do-i-need",
    permanent: true
  },
  {
    source: "/driveway-cost-calculator-4",
    destination: "https://www.asphaltprice.com/driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/parking-lot-paving-cost-calculator-5",
    destination: "https://www.asphaltprice.com/parking-lot-paving-cost-calculator",
    permanent: true
  },
  {
    source: "/blacktop-driveway-cost-estimator-6",
    destination: "https://www.asphaltprice.com/asphalt-driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/asphalt-cost-per-square-foot-7",
    destination: "https://www.asphaltprice.com/asphalt-cost-per-square-foot",
    permanent: true
  },
  {
    source: "/hot-mix-asphalt-cost-per-ton-8",
    destination: "https://www.asphaltprice.com/hot-mix-asphalt-cost-per-ton",
    permanent: true
  },
  {
    source: "/tar-and-chip-driveway-cost-calculator-9",
    destination: "https://www.asphaltprice.com/tar-and-chip-driveway-cost-calculator",
    permanent: true
  },
  {
    source: "/:path*",
    has: [
      {
        type: "host",
        value: "asphaltprice.com"
      }
    ],
    destination: "https://www.asphaltprice.com/:path*",
    permanent: true
  }
];
