"use client";

import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

/**
 * The Sanity Studio, mounted at /studio.
 *
 * This file is explicitly a Client Component even though `NextStudio` already
 * carries "use client". Without the directive here, `sanity.config.ts` is
 * imported from the server graph, which resolves the `sanity` package — and its
 * `swr` dependency — under Node's "react-server" export condition. swr's
 * react-server build has no default export, and the build fails with
 * "Export default doesn't exist in target module".
 *
 * Marking the page as client keeps the whole Studio in the browser graph, which
 * is where it belongs anyway: it is a single-page app that never server-renders.
 * Metadata and route config live in the sibling layout.tsx.
 */
export default function StudioPage() {
  return <NextStudio config={config} />;
}
