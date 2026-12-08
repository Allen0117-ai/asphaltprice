import { ogAssetPath, readOgImageQuery } from "../lib/og-image-url.ts";
import { redirects, securityHeaders } from "../site-routing.mjs";
import { legacyIconEndpoint, serveLegacyIcon } from "./legacy-icon.mjs";

const legacyRedirects = new Map(redirects.filter(({ has }) => !has)
  .map(({ source, destination }) => [source, destination]));
const redirectHeaders = Object.fromEntries(securityHeaders(false).map(({ key, value }) => [key, value]));

async function serveOgImage(request, assets, url) {
  const assetPath = await ogAssetPath(readOgImageQuery(url));
  const image = await assets.fetch(new Request(new URL(assetPath, url), request));
  if (image.status !== 404) return image;

  return assets.fetch(new Request(new URL("/social-images/default.png", url), request));
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    if ((path === "/og" || path === legacyIconEndpoint) && path !== url.pathname) {
      url.pathname = path;
      return Response.redirect(url, 308);
    }

    if (path === "/og") return serveOgImage(request, env.ASSETS, url);
    if (path === legacyIconEndpoint) return serveLegacyIcon(request, env.ASSETS, url);

    // Ordinary files and exact static redirects are served before this fallback.
    const destination = legacyRedirects.get(path.toLowerCase());
    if (destination) {
      return new Response(null, {
        status: 308,
        headers: { ...redirectHeaders, Location: destination + url.search }
      });
    }

    const page = await env.ASSETS.fetch(new Request(new URL("/404", url), {
      method: request.method === "HEAD" ? "HEAD" : "GET"
    }));
    return new Response(page.body, { status: 404, headers: page.headers });
  }
};

export default worker;
