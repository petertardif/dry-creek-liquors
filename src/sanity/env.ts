export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-01-01";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";

/**
 * Whether a Sanity project is actually wired up.
 *
 * Every query in this app falls back to hard-coded content when this is false,
 * so `npm run dev` renders the complete, correct homepage on a fresh clone with
 * no .env.local at all. That keeps design work unblocked by CMS setup, and it
 * means a Sanity outage degrades to stale-but-correct rather than to a blank page.
 */
export const sanityConfigured = projectId.length > 0;
