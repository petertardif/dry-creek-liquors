import { defineField, defineType } from "sanity";

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  description:
    "Tastings and in-store events. The homepage shows the next two that haven't happened yet — past events disappear on their own.",
  fields: [
    defineField({
      name: "title",
      title: "What is it",
      type: "string",
      description: "e.g. “Rum & Tiki tasting night”",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startsAt",
      title: "Date and start time",
      type: "datetime",
      options: { timeStep: 15 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "details",
      title: "Details",
      type: "text",
      rows: 4,
      description: "Optional. Shown on the Events page, not on the homepage.",
    }),
  ],
  orderings: [
    { name: "soonest", title: "Soonest first", by: [{ field: "startsAt", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", startsAt: "startsAt" },
    prepare: ({ title, startsAt }) => ({
      title,
      subtitle: startsAt
        ? new Date(startsAt).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "America/Denver",
          })
        : "No date set",
    }),
  },
});
