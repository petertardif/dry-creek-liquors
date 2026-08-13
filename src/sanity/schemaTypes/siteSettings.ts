import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  // Singleton — the Studio structure pins this to one document.
  fields: [
    defineField({
      name: "announcement",
      title: "Top banner",
      type: "string",
      description:
        "The thin gold strip at the very top of every page. Good place for tonight's closing time or a holiday notice. Separate parts with · ",
      validation: (rule) => rule.required().max(160),
    }),

    defineField({
      name: "heroEyebrow",
      title: "Hero — small label",
      type: "string",
      description: "The small gold text above the big headline.",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero — headline",
      type: "text",
      rows: 2,
      description: "The large headline. Press Enter to control where the line breaks.",
    }),
    defineField({
      name: "heroBody",
      title: "Hero — paragraph",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroImage",
      title: "Hero — background photo",
      type: "image",
      options: { hotspot: true },
      description:
        "Wide storefront or shelf photo. Upload the largest version you have — at least 1600px across, or it will look blurry on big screens.",
      fields: [
        defineField({
          name: "alt",
          title: "Describe this photo",
          type: "string",
          validation: (rule) => rule.required().max(160),
        }),
      ],
    }),

    defineField({
      name: "categoriesEyebrow",
      title: "Categories — small label",
      type: "string",
    }),
    defineField({
      name: "categoriesHeading",
      title: "Categories — heading",
      type: "string",
    }),

    defineField({
      name: "hours",
      title: "Store hours",
      type: "array",
      description:
        "Shown in the footer. One row per line, e.g. “Sun–Thu” / “9am–10pm”. Leave the day blank for a note like “Closed Christmas Day”.",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Days", type: "string" },
            {
              name: "value",
              title: "Hours",
              type: "string",
              validation: (rule) => rule.required(),
            },
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),

    defineField({
      name: "signupHeading",
      title: "Email signup — heading",
      type: "string",
    }),
    defineField({
      name: "signupBody",
      title: "Email signup — paragraph",
      type: "text",
      rows: 3,
      description:
        "Do not promise text messages here. The signup form collects email only.",
    }),
    defineField({
      name: "rewardsBlurb",
      title: "Rewards pill text",
      type: "string",
    }),
  ],

  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});
