/**
 * Static facts about the business.
 *
 * These live in code rather than Sanity on purpose: they are the store's
 * NAP (name / address / phone) and they feed the LocalBusiness JSON-LD.
 * Search engines punish NAP that drifts between your site and your Google
 * Business Profile, so this is deliberately a one-place, developer-reviewed
 * change rather than something editable in the CMS.
 *
 * Anything the owner should be able to change weekly lives in Sanity instead
 * (see src/sanity/schemaTypes) — announcement bar, hours, events, arrivals.
 */

export const site = {
  name: "Dry Creek Liquors",
  tagline: "Family-owned in Centennial since 1986",
  foundingYear: "1986",
  description:
    "Family-owned liquor store in Centennial, Colorado since 1986. Over 1,000 spirits, certified sommeliers, the lowest case beer prices in the state, and a legendary tiki mug collection.",

  address: {
    street: "7500 S University Blvd",
    locality: "Centennial",
    region: "CO",
    postalCode: "80122",
    country: "US",
  },

  // Used for the "Get Directions" CTA and the Contact page map link.
  geo: { latitude: 39.5847, longitude: -104.9578 },

  phone: "303-220-9399",
  // E.164, required by schema.org and by tel: links.
  phoneE164: "+13032209399",

  instagram: {
    handle: "@drycreekliquors",
    url: "https://www.instagram.com/drycreekliquors",
  },

  /**
   * Machine-readable hours for JSON-LD. The human-readable version the footer
   * renders comes from Sanity so the owner can change it for holidays.
   * Keep these two in sync when regular hours actually change.
   */
  openingHours: [
    { days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "22:00" },
    { days: ["Friday", "Saturday"], opens: "09:00", closes: "23:30" },
  ],
} as const;

export const nav = [
  { label: "Categories", href: "/categories" },
  { label: "Events", href: "/events" },
  { label: "Recipes", href: "/recipes" },
  { label: "Rewards", href: "/rewards" },
  { label: "Contact", href: "/contact" },
] as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`,
)}`;

/**
 * Canonical origin. Vercel exposes VERCEL_PROJECT_PRODUCTION_URL; set
 * NEXT_PUBLIC_SITE_URL explicitly once the real domain is live so canonical
 * tags and the sitemap don't point at a preview deployment.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
