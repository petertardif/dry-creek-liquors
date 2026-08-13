import type { SchemaTypeDefinition } from "sanity";

import { arrival } from "./arrival";
import { category } from "./category";
import { cocktail } from "./cocktail";
import { event } from "./event";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  category,
  arrival,
  event,
  cocktail,
];
