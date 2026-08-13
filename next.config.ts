import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Sanity's asset CDN — everything the store owner uploads.
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
      // Instagram serves media from rotating scontent-*.cdninstagram.com hosts,
      // and occasionally from fbcdn.net. Both are needed for the feed to render.
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
    ],
    // Instagram's signed URLs expire. Cache the optimized rendition for an hour,
    // matching how often the feed itself is refetched.
    minimumCacheTTL: 3600,
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
