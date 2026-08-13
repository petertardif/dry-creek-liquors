import { defineField, defineType } from "sanity";

import { photo } from "./photo";

export const arrival = defineType({
  name: "arrival",
  title: "New arrival",
  type: "document",
  description:
    "The dark cards under “New arrivals & restocks”. The homepage shows the first four.",
  fields: [
    defineField({
      name: "title",
      title: "Product",
      type: "string",
      description: "e.g. “W.L. Weller Special Reserve”",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "note",
      title: "Short note",
      type: "string",
      description:
        "One line under the name — e.g. “Back in stock this week”. Keep it under about 40 characters so it stays on one line.",
      validation: (rule) => rule.max(60),
    }),
    photo("image", "Bottle photo"),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      description: "Lower numbers come first. Leave blank to sort by newest.",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "note", media: "image" },
  },
});
