import { query } from "./client";
import {
  arrivalsFallback,
  categoriesFallback,
  cocktailFallback,
  eventsFallback,
  settingsFallback,
} from "./fallbacks";
import { imgProjection } from "./image";
import type { Arrival, Category, Cocktail, SiteSettings, StoreEvent } from "./types";

/**
 * Every getter here resolves to a plain, render-ready shape and can never throw
 * or return empty — see `query()` in client.ts for the fallback contract.
 */

export function getSettings(): Promise<SiteSettings> {
  return query<SiteSettings>(
    `*[_type == "siteSettings"][0]{
      "announcement": coalesce(announcement, $fb.announcement),
      "heroEyebrow": coalesce(heroEyebrow, $fb.heroEyebrow),
      "heroHeadline": coalesce(heroHeadline, $fb.heroHeadline),
      "heroBody": coalesce(heroBody, $fb.heroBody),
      "heroImage": coalesce(heroImage ${imgProjection}, $fb.heroImage),
      "categoriesEyebrow": coalesce(categoriesEyebrow, $fb.categoriesEyebrow),
      "categoriesHeading": coalesce(categoriesHeading, $fb.categoriesHeading),
      "hours": coalesce(hours[]{ "label": coalesce(label, ""), value }, $fb.hours),
      "signupHeading": coalesce(signupHeading, $fb.signupHeading),
      "signupBody": coalesce(signupBody, $fb.signupBody),
      "rewardsBlurb": coalesce(rewardsBlurb, $fb.rewardsBlurb)
    }`,
    { fb: settingsFallback },
    settingsFallback,
  );
}

export function getCategories(): Promise<Category[]> {
  return query<Category[]>(
    `*[_type == "category"] | order(order asc, title asc){
      _id,
      title,
      "href": "/categories#" + slug.current,
      image ${imgProjection}
    }`,
    {},
    categoriesFallback,
  );
}

export function getArrivals(): Promise<Arrival[]> {
  return query<Arrival[]>(
    `*[_type == "arrival"] | order(coalesce(order, 99) asc, _createdAt desc)[0...4]{
      _id,
      title,
      "note": coalesce(note, ""),
      image ${imgProjection}
    }`,
    {},
    arrivalsFallback,
  );
}

/** Upcoming events only — a past tasting on the homepage looks abandoned. */
export function getEvents(): Promise<StoreEvent[]> {
  return query<StoreEvent[]>(
    `*[_type == "event" && startsAt >= now()] | order(startsAt asc)[0...$limit]{
      _id, title, startsAt
    }`,
    { limit: 2 },
    eventsFallback,
  );
}

export function getCocktail(): Promise<Cocktail> {
  return query<Cocktail>(
    `*[_type == "cocktail"] | order(publishedAt desc)[0]{ _id, name, recipe }`,
    {},
    cocktailFallback,
  );
}
