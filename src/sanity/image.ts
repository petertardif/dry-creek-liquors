import type { Img } from "./types";

/**
 * Ask Sanity's CDN for an appropriately-sized, modern-format rendition.
 *
 * Local /public assets pass through untouched — next/image already handles those.
 * For Sanity-hosted images this trims the original down before Next's optimizer
 * ever sees it, which matters because a phone photo uploaded by the store owner
 * can easily be 8MB.
 */
export function sized(img: Img, width: number, height?: number): string {
  if (!img.url.startsWith("https://cdn.sanity.io")) return img.url;

  const url = new URL(img.url);
  url.searchParams.set("w", String(width));
  if (height !== undefined) {
    url.searchParams.set("h", String(height));
    url.searchParams.set("fit", "crop");
    url.searchParams.set("crop", "entropy");
  }
  url.searchParams.set("auto", "format");
  url.searchParams.set("q", "80");
  return url.toString();
}

/** GROQ projection that produces an `Img`. Keep in step with the type. */
export const imgProjection = `{
  "url": asset->url,
  "blurDataURL": asset->metadata.lqip,
  "alt": coalesce(alt, "")
}`;
