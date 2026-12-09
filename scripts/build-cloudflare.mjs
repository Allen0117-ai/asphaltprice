import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

import { renderOgImage } from "../lib/og-image.tsx";
import { ogAssetPath, readOgImageQuery } from "../lib/og-image-url.ts";
import { siteConfig } from "../lib/site.ts";
import { ga4BuildVariable, getGa4MeasurementId, redirects, securityHeaders } from "../site-routing.mjs";
import { legacyIconAssetPath, legacyIconQuality, legacyIconWidths } from "../cloudflare/legacy-icon.mjs";

const require = createRequire(import.meta.url);
const output = "out";

function exportNext(ga4MeasurementId) {
  const dotenvFiles = [".env", ".env.local", ".env.production", ".env.production.local"];
  const unexpectedConfig = [
    ...dotenvFiles.filter((file) => existsSync(file)),
    ...Object.keys(process.env).filter((name) => name.startsWith("NEXT_PUBLIC_") && name !== ga4BuildVariable)
  ];
  if (unexpectedConfig.length) {
    throw new Error(`Remove unsupported settings from the export environment: ${unexpectedConfig.join(", ")}`);
  }

  const build = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
    stdio: "inherit",
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      TMPDIR: process.env.TMPDIR,
      CI: "1",
      NEXT_TELEMETRY_DISABLED: "1",
      ASPHALT_STATIC_EXPORT: "1",
      ...(ga4MeasurementId ? { [ga4BuildVariable]: ga4MeasurementId } : {})
    }
  });
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error(`Next export failed: ${build.signal ?? build.status}`);
}

async function writeOgImage(file, title, path) {
  mkdirSync(dirname(file), { recursive: true });
  const image = await renderOgImage(title, path).arrayBuffer();
  writeFileSync(file, Buffer.from(image));
}

async function exportOgImages(files) {
  const summaries = new Set();
  for (const file of files.filter((name) => name.endsWith(".html"))) {
    const html = readFileSync(join(output, file), "utf8");
    // Match image URLs emitted by buildSocialImageUrl in metadata and JSON-LD.
    for (const url of html.matchAll(/\/og\?title=[\w%+*.-]+(?:&amp;|&|\\u0026)path=[\w%+*.-]+/g)) {
      summaries.add(url[0].replace(/&amp;|\\u0026/g, "&"));
    }
  }
  if (!summaries.size) throw new Error("Export contains no page-specific OG image URLs.");

  const defaultImage = readOgImageQuery(new URL("/og", siteConfig.url));
  await writeOgImage(join(output, "social-images/default.png"), defaultImage.title, defaultImage.path);
  for (const summary of summaries) {
    const image = readOgImageQuery(new URL(summary, siteConfig.url));
    const file = join(output, await ogAssetPath(image));
    if (!existsSync(file)) await writeOgImage(file, image.title, image.path);
  }
}

async function exportLegacyIcons() {
  const { optimizeImage } = require("next/dist/server/image-optimizer.js");
  const buffer = readFileSync(join(output, siteConfig.icon.slice(1)));

  for (const width of legacyIconWidths) {
    for (const format of ["png", "webp"]) {
      const file = join(output, legacyIconAssetPath(width, format));
      const resized = await optimizeImage({
        buffer,
        contentType: `image/${format}`,
        width: Number(width),
        quality: Number(legacyIconQuality)
      });
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, resized);
    }
  }
}

function writeRoutingFiles(ga4Enabled) {
  const headerLines = securityHeaders(false, ga4Enabled).map(({ key, value }) => `  ${key}: ${value}`);
  writeFileSync(join(output, "_headers"), [
    "/*",
    ...headerLines,
    "/opengraph-image",
    "  Content-Type: image/png",
    "/twitter-image",
    "  Content-Type: image/png",
    ""
  ].join("\n"));

  // Apex → www is a zone Redirect Rule so regular assets stay on the free asset path.
  const legacyLines = redirects.filter(({ has }) => !has).flatMap(({ source, destination }) => [
    `${source} ${destination} 308`,
    `${source}/ ${destination} 308`
  ]);
  const sitemap = readFileSync(join(output, "sitemap.xml"), "utf8");
  const canonicalPaths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname);
  const trailingSlashLines = canonicalPaths.filter((path) => path !== "/").map((path) => `${path}/ ${path} 308`);
  writeFileSync(join(output, "_redirects"), [...legacyLines, ...trailingSlashLines, ""].join("\n"));
}

async function main() {
  const ga4MeasurementId = getGa4MeasurementId();
  exportNext(ga4MeasurementId);
  rmSync(join(output, "_not-found.txt"), { force: true });
  rmSync(join(output, "_not-found"), { recursive: true, force: true });
  const files = readdirSync(output, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(output.length + 1));
  for (const required of ["index.html", "404.html", "robots.txt", "sitemap.xml", siteConfig.icon.slice(1)]) {
    if (!files.includes(required)) throw new Error(`Missing required asset: ${required}`);
  }
  await exportOgImages(files);
  await exportLegacyIcons();
  writeRoutingFiles(Boolean(ga4MeasurementId));

  const assets = readdirSync(output, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !["_headers", "_redirects"].includes(entry.name));
  const largest = Math.max(...assets.map((entry) => statSync(join(entry.parentPath, entry.name)).size));
  if (assets.length > 20_000 || largest > 25 * 1024 * 1024) {
    throw new Error(`Cloudflare Free asset limit exceeded: ${assets.length} files, largest ${largest} bytes`);
  }
  console.log(`Cloudflare export: ${assets.length} assets, largest ${largest} bytes`);
}

void main();
