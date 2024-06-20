import type { SchemaTypeDefinition } from "sanity";

import documentPage from "@/sanity/schemas/documentPage";
import { localeString } from "@/sanity/schemas/localeString";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [localeString, documentPage],
};
