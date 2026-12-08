import { readOgImageQuery } from "@/lib/og-image-url";
import { renderOgImage } from "@/lib/og-image";

export const runtime = "nodejs";

export function GET(request: Request) {
  const { title, path } = readOgImageQuery(new URL(request.url));
  return renderOgImage(title, path);
}
