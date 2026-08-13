import type { Metadata, Viewport } from "next";

/**
 * Server-side shell for the Studio.
 *
 * Route segment config and metadata have to be exported from a server file, but
 * the Studio itself must not be one — see the note in page.tsx. So the two are
 * split: this file carries the config, page.tsx carries the client boundary.
 */
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Studio — Dry Creek Liquors",
  // The CMS should never turn up in search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
