import type { SchemaTypeDefinition } from "sanity";

import documentPage from "@/sanity/schemas/documentPage";
import {
  localeFile,
  localeImage,
  localeString,
} from "@/sanity/schemas/localeObject";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [localeString, localeImage, localeFile, documentPage],
};
