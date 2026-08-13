import { site, siteUrl } from "@/lib/site";

/**
 * LocalBusiness structured data.
 *
 * This is the highest-leverage SEO on the whole site. For a brick-and-mortar
 * store, most traffic arrives via "liquor store near me" style queries, and
 * Google reconciles this markup against the Google Business Profile to build the
 * map pack listing. The name, address, and phone here must match that profile
 * character for character — which is why they come from lib/site.ts rather than
 * from the CMS.
 *
 * schema.org/LiquorStore is a subtype of Store → LocalBusiness, so it inherits
 * everything Google looks for while being specific about what the business is.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LiquorStore",
    "@id": `${siteUrl}/#store`,
    name: site.name,
    description: site.description,
    url: siteUrl,
    telephone: site.phoneE164,
    image: `${siteUrl}/assets/store-front-sign.jpg`,
    logo: `${siteUrl}/assets/logo-shield-gold.png`,
    foundingDate: site.foundingYear,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: site.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    sameAs: [site.instagram.url],
  };

  return (
    <script
      type="application/ld+json"
      // Content is a literal built above — no user or CMS input reaches it.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
