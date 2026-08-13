import type { Arrival, Category, Cocktail, SiteSettings, StoreEvent } from "./types";

/**
 * The copy and imagery from the approved design comp, verbatim.
 *
 * This is what renders before Sanity is connected, and what renders if Sanity
 * is ever unreachable. Treat it as the design's source of truth: when the CMS
 * is populated it takes over, but this should always be a shippable homepage.
 *
 * Two knowing deviations from the comp, both agreed before build:
 *   1. The hero's "SHOP NOW" button is gone — this is not a storefront.
 *   2. The signup band no longer promises SMS. US text marketing needs A2P 10DLC
 *      registration nobody has filed, and Mailchimp's free tier is email only.
 */

export const settingsFallback: SiteSettings = {
  announcement:
    "Family-owned in Centennial since 1986 · 7500 S University Blvd · Open until 10pm tonight",

  heroEyebrow: "Est. 1986 · Centennial, Colorado",
  heroHeadline: "Raid the shelves.\n1,000+ spirits await.",
  heroBody:
    "Certified sommeliers, the lowest case beer prices in the state, and the biggest tiki-mug collection you'll find at a liquor store. Come see for yourself.",
  heroImage: {
    url: "/assets/store-front-sign.jpg",
    alt: "The Dry Creek Liquors storefront sign in Centennial, Colorado",
  },

  categoriesEyebrow: "What we carry",
  categoriesHeading: "Shop by category",

  hours: [
    { label: "Sun–Thu", value: "9am–10pm" },
    { label: "Fri–Sat", value: "9am–11:30pm" },
    { label: "", value: "Closed Christmas Day" },
  ],

  signupHeading: "Never miss a restock. Join the list.",
  signupBody:
    "Email alerts the moment limited releases hit the shelf — plus first word on tastings and case-discount deals.",

  rewardsBlurb: "Dry Creek Rewards — earn points on every case",
};

export const categoriesFallback: Category[] = [
  {
    _id: "fallback-wine",
    title: "Wine",
    href: "/categories#wine",
    image: { url: "/assets/wine-wall.jpg", alt: "Wall of wine bottles at Dry Creek Liquors" },
  },
  {
    _id: "fallback-spirits",
    title: "Spirits & Bourbon",
    href: "/categories#spirits",
    image: {
      url: "/assets/liquor-shelves.jpg",
      alt: "Shelves of spirits and bourbon at Dry Creek Liquors",
    },
  },
  {
    _id: "fallback-beer",
    title: "Beer & Kegs",
    href: "/categories#beer",
    image: { url: "/assets/beer-cooler.jpg", alt: "Walk-in beer cooler at Dry Creek Liquors" },
  },
  {
    _id: "fallback-na",
    title: "Non-Alcoholic",
    href: "/categories#non-alcoholic",
    image: {
      url: "/assets/soda-selection.jpg",
      alt: "Cooler shelves stocked with craft and imported sodas in glass bottles",
    },
  },
  {
    _id: "fallback-vape",
    title: "Vape",
    href: "/categories#vape",
    image: {
      url: "/assets/vape-selection.webp",
      alt: "Retail shelf lined with colorful disposable vapes and pod flavors",
    },
  },
];

export const arrivalsFallback: Arrival[] = [
  {
    _id: "fallback-weller",
    title: "W.L. Weller Special Reserve",
    note: "Back in stock this week",
    image: {
      url: "/assets/weller_reserve_three_bottles_stock.webp",
      alt: "Three bottles of W.L. Weller Special Reserve bourbon",
    },
  },
  {
    _id: "fallback-crown",
    title: "Crown Royal Blackberry",
    note: "Limited availability — hurry in",
    image: {
      url: "/assets/crown-royal-blackberry-canadian-flavored-whisky_RoyalBatch.webp",
      alt: "A bottle of Crown Royal Blackberry whisky beside its blackberry-illustrated gift box",
    },
  },
  {
    _id: "fallback-saints",
    title: "Little Saints Non-Alcoholic",
    note: "As seen on Shark Tank",
    image: {
      url: "/assets/little_saints.webp",
      alt: "Six cans of Little Saints non-alcoholic Ginger Mule sparkling cocktail",
    },
  },
  {
    _id: "fallback-hamilton",
    title: "Hamilton Petite Shrubb Rum",
    note: "Now pouring in-store",
    image: {
      url: "/assets/hamilton-petite-canne-shrubb-orange-liqueur.webp",
      alt: "A bottle of Hamilton Petite Shrubb orange liqueur",
    },
  },
];

export const eventsFallback: StoreEvent[] = [
  { _id: "fallback-tiki-night", title: "Rum & Tiki tasting night", startsAt: "2026-08-22T18:00:00-06:00" },
  { _id: "fallback-whiskey", title: "Whiskey & bourbon flight", startsAt: "2026-09-05T17:30:00-06:00" },
];

export const cocktailFallback: Cocktail = {
  _id: "fallback-cocktail",
  name: "The Spooky Espresso Martini",
  recipe:
    "1.25oz Crown Royal Vanilla · 0.75oz coffee liqueur · 0.5oz simple syrup · 1oz espresso. Drape a heated marshmallow over the glass and enjoy.",
};
