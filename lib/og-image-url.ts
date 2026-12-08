import { siteConfig } from "./site";

function cleanText(value: string | null, fallback: string, maxLength: number) {
  const normalized = value?.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return (normalized || fallback).slice(0, maxLength);
}

export function readOgImageQuery(url: URL) {
  return {
    title: cleanText(url.searchParams.get("title"), siteConfig.name, 90),
    path: cleanText(url.searchParams.get("path"), "/", 80)
  };
}

export async function ogAssetPath({ title, path }: ReturnType<typeof readOgImageQuery>) {
  const payload = new TextEncoder().encode(JSON.stringify([title, path]));
  const digest = await crypto.subtle.digest("SHA-256", payload);
  return `/social-images/${Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")}.png`;
}
