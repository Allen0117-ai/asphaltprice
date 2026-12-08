import { ogAssetPath, readOgImageQuery } from "../lib/og-image-url.ts";

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/og" && url.pathname !== "/og/") {
      // Direct requests for Next's exported error documents must also return 404.
      const page = await env.ASSETS.fetch(new Request(new URL("/404", url), {
        method: request.method === "HEAD" ? "HEAD" : "GET"
      }));
      return new Response(page.body, { status: 404, headers: page.headers });
    }

    if (url.pathname === "/og/") {
      url.pathname = "/og";
      return Response.redirect(url, 308);
    }

    const assetPath = await ogAssetPath(readOgImageQuery(url));
    const image = await env.ASSETS.fetch(new Request(new URL(assetPath, url), request));
    if (image.status !== 404) return image;

    return env.ASSETS.fetch(new Request(new URL("/social-images/default.png", url), request));
  }
};

export default worker;
