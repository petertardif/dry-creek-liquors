import "server-only";

export type InstagramPost = {
  id: string;
  permalink: string;
  imageUrl: string;
  /** First line of the caption, trimmed — used as alt text. */
  alt: string;
};

type GraphMedia = {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
};

const ENDPOINT = "https://graph.instagram.com/me/media";
const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink";

/** Refetch at most hourly. The store posts a few times a week at most. */
const REVALIDATE_SECONDS = 3600;

function toAlt(caption: string | undefined, fallbackIndex: number): string {
  const firstLine = (caption ?? "").split("\n")[0]?.trim() ?? "";
  if (!firstLine) return `Instagram post ${fallbackIndex + 1} from Dry Creek Liquors`;
  return firstLine.length > 150 ? `${firstLine.slice(0, 147)}…` : firstLine;
}

/**
 * Fetch recent posts from the Instagram Graph API.
 *
 * Returns [] rather than throwing on every failure path, because the three
 * likely failures in production are all "the section should quietly stand down",
 * not "take the homepage down":
 *
 *   1. INSTAGRAM_ACCESS_TOKEN is unset (local dev, first deploy).
 *   2. The token expired. Long-lived tokens last 60 days and must be refreshed
 *      at least once in that window — see `npm run instagram:refresh`. If nobody
 *      refreshes it, this starts returning 190 and the grid falls back.
 *   3. Instagram is rate-limiting or down.
 *
 * The caller renders a follow-us card when the list is empty.
 */
export async function getInstagramPosts(limit = 6): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    // Say so out loud. Returning [] silently here is what makes an unconfigured
    // feed look like a broken one — the section renders its fallback card and
    // there is nothing in the logs to explain why.
    console.warn(
      "[instagram] INSTAGRAM_ACCESS_TOKEN is not set — the feed is showing its " +
        "fallback card. See the Instagram section of the README to set one up.",
    );
    return [];
  }

  const url = new URL(ENDPOINT);
  url.searchParams.set("fields", FIELDS);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("access_token", token);

  try {
    const response = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

    if (!response.ok) {
      const body = await response.text();
      console.error(
        `[instagram] ${response.status} ${response.statusText} — feed hidden. ` +
          `If this is an OAuthException code 190, the access token has expired; ` +
          `run "npm run instagram:refresh". Response: ${body.slice(0, 300)}`,
      );
      return [];
    }

    const { data } = (await response.json()) as { data?: GraphMedia[] };
    if (!Array.isArray(data)) return [];

    return data
      .map((media, index) => {
        // Videos and reels have no media_url usable as a still; use the thumbnail.
        const imageUrl = media.media_type === "VIDEO" ? media.thumbnail_url : media.media_url;
        if (!imageUrl) return null;

        return {
          id: media.id,
          permalink: media.permalink,
          imageUrl,
          alt: toAlt(media.caption, index),
        } satisfies InstagramPost;
      })
      .filter((post): post is InstagramPost => post !== null)
      .slice(0, limit);
  } catch (error) {
    console.error("[instagram] request failed, feed hidden:", error);
    return [];
  }
}
