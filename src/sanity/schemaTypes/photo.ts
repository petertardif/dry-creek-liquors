import { defineField } from "sanity";

/**
 * Shared image field.
 *
 * `alt` is required on purpose. The person filling this in is the store owner,
 * not a developer, and a required field with a plain-English description is the
 * only reliable way to keep alt text on the site.
 */
export const photo = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Describe this photo",
        type: "string",
        description:
          "One short sentence, for screen readers and for when the image fails to load. e.g. “Walk-in beer cooler stocked with Colorado craft six-packs”.",
        validation: (rule) => rule.required().max(160),
      }),
    ],
  });
