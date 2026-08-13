import { defineField, defineType } from "sanity";

import { photo } from "./photo";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  description: "The six tiles in the “Shop by category” row on the homepage.",
  fields: [
    defineField({
      name: "title",
      title: "Name",
      type: "string",
      description: "e.g. “Spirits & Bourbon”. Shown in capitals on the site.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Link anchor",
      type: "slug",
      options: { source: "title", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    photo("image", "Photo"),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      description: "Lower numbers come first. 1 is the leftmost tile.",
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    { name: "manual", title: "Position", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "order", media: "image" },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle ? `Position ${subtitle}` : "No position set",
      media,
    }),
  },
});
