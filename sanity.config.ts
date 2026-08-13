import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

/**
 * The Studio is mounted inside this Next app at /studio, so the store owner has
 * one URL to bookmark and no second deployment to maintain. On Sanity's free
 * tier this also keeps us to a single project with 3 seats, which is enough for
 * the owner, a manager, and a developer.
 */
export default defineConfig({
  name: "dry-creek-liquors",
  title: "Dry Creek Liquors",
  basePath: "/studio",
  projectId,
  dataset,

  schema: { types: schemaTypes },

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Pinned singleton — the owner should edit the one settings doc,
            // never be offered a "create another" button for it.
            S.listItem()
              .title("Site settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.documentTypeListItem("arrival").title("New arrivals"),
            S.documentTypeListItem("event").title("Events"),
            S.documentTypeListItem("cocktail").title("Cocktail of the month"),
            S.divider(),
            S.documentTypeListItem("category").title("Categories"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],

  document: {
    // Hide the singleton from global "new document" menus.
    newDocumentOptions: (prev) => prev.filter((t) => t.templateId !== "siteSettings"),
  },
});
