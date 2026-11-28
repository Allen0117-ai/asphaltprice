/** @type {import('next').NextConfig} */
const isDevelopment = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDevelopment ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests"
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
];

const nextConfig = {
  typedRoutes: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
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
  }
};

export default nextConfig;
