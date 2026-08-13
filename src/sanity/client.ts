import { createClient, type SanityClient } from "next-sanity";

import { apiVersion, dataset, projectId, sanityConfigured } from "./env";

export const client: SanityClient | null = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // The CDN serves cached, published content. Combined with the route-level
      // revalidate below this is the cheap path and keeps us inside the free tier's
      // API quota — uncached requests are the ones that get metered hardest.
      useCdn: true,
      perspective: "published",
    })
  : null;

/** How long a page may serve cached CMS content before refetching, in seconds. */
export const REVALIDATE = 300;

/**
 * Run a GROQ query, falling back to static content on any failure.
 *
 * The fallback fires in three cases: Sanity isn't configured, the request
 * throws, or the query returns nothing. A liquor store's homepage should never
 * 500 because a CMS is unreachable, and an empty result is almost always
 * "nobody has filled this in yet" rather than "render an empty section".
 */
export async function query<T>(
  groq: string,
  params: Record<string, unknown>,
  fallback: T,
): Promise<T> {
  if (!client) return fallback;

  try {
    const result = await client.fetch<T>(groq, params, {
      next: { revalidate: REVALIDATE },
    });

    if (result == null || (Array.isArray(result) && result.length === 0)) {
      return fallback;
    }
    return result;
  } catch (error) {
    console.error("[sanity] query failed, using fallback content:", error);
    return fallback;
  }
}
