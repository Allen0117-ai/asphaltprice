import { siteConfig } from "../lib/site.ts";

// The widths emitted in the old header image's srcset at quality 75.
export const legacyIconWidths = [
  "32", "48", "64", "96", "128", "256", "384", "640",
  "750", "828", "1080", "1200", "1920", "2048", "3840"
];
export const legacyIconQuality = "75";
export const legacyIconEndpoint = "/_next/image";

export function legacyIconAssetPath(width, format) {
  return `/legacy-icons/${width}.${format}`;
}

function acceptsWebp(accept) {
  return accept?.split(",").some((item) => {
    const [mediaType, ...parameters] = item.split(";");
    return mediaType.trim().toLowerCase() === "image/webp" &&
      !parameters.some((parameter) => /^q\s*=\s*0(?:\.0*)?$/i.test(parameter.trim()));
  });
}

export async function serveLegacyIcon(request, assets, url) {
  if (!["GET", "HEAD"].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const query = url.searchParams;
  const width = query.get("w");
  if (query.size !== 3 || query.get("url") !== siteConfig.icon ||
      query.get("q") !== legacyIconQuality || !legacyIconWidths.includes(width)) {
    return new Response("Unsupported icon parameters", { status: 400 });
  }

  const format = acceptsWebp(request.headers.get("accept")) ? "webp" : "png";
  const assetUrl = new URL(legacyIconAssetPath(width, format), url);
  const image = await assets.fetch(new Request(assetUrl, request));
  const headers = new Headers(image.headers);
  headers.append("Vary", "Accept");
  return new Response(image.body, { status: image.status, headers });
}
