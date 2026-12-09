import { getGa4MeasurementId, securityHeaders, redirects } from "./site-routing.mjs";

const staticExport = process.env.ASPHALT_STATIC_EXPORT === "1";
const ga4Enabled = Boolean(getGa4MeasurementId());

/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  // The live query-based OG route is only needed by the Next server.
  pageExtensions: staticExport
    ? ["tsx", "ts", "jsx", "js"]
    : ["server.tsx", "tsx", "ts", "jsx", "js"],
  ...(staticExport
    ? {
        output: "export",
        images: { unoptimized: true }
      }
    : {
        async headers() {
          return [{
            source: "/:path*",
            headers: securityHeaders(process.env.NODE_ENV !== "production", ga4Enabled)
          }];
        },
        async redirects() {
          return redirects;
        }
      })
};

export default nextConfig;
