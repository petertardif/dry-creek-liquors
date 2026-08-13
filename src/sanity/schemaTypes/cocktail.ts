import { defineField, defineType } from "sanity";

export const cocktail = defineType({
  name: "cocktail",
  title: "Cocktail of the month",
  type: "document",
  description:
    "The homepage shows whichever one has the most recent date — publish a new one and it takes over automatically.",
  fields: [
    defineField({
      name: "name",
      title: "Cocktail name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "recipe",
      title: "Recipe",
      type: "text",
      rows: 4,
      description:
        "Ingredients and method as one paragraph. Separate measures with · like the example on the site.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Feature from",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    { name: "newest", title: "Newest first", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "name", subtitle: "publishedAt" },
    prepare: ({ title, subtitle }) => ({
      title,
      subtitle: subtitle ? new Date(subtitle).toLocaleDateString("en-US") : "",
    }),
  },
});
