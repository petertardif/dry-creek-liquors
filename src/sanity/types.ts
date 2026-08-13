/**
 * The shapes components consume.
 *
 * Deliberately plain: every Sanity reference, asset, and Portable Text block is
 * resolved to a primitive inside queries.ts. Components never import a Sanity
 * type, so swapping the CMS later touches one directory instead of the whole app.
 */

export type Img = {
  url: string;
  alt: string;
  /** Sanity LQIP data URI. Absent for local /public assets. */
  blurDataURL?: string | null;
};

export type Category = {
  _id: string;
  title: string;
  href: string;
  image: Img | null;
};

export type Arrival = {
  _id: string;
  title: string;
  note: string;
  image: Img | null;
};

export type StoreEvent = {
  _id: string;
  title: string;
  /** ISO 8601 datetime. Rendered in America/Denver regardless of viewer locale. */
  startsAt: string;
};

export type Cocktail = {
  _id: string;
  name: string;
  recipe: string;
};

export type HoursRow = {
  label: string;
  value: string;
};

export type SiteSettings = {
  announcement: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroBody: string;
  heroImage: Img | null;
  categoriesEyebrow: string;
  categoriesHeading: string;
  hours: HoursRow[];
  signupHeading: string;
  signupBody: string;
  rewardsBlurb: string;
};
