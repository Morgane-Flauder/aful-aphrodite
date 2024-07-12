import type { SchemaTypeDefinition } from "sanity";

import documentPage from "@/sanity/schemas/documentPage";
import {
  localeBlockContent,
  localeFile,
  localeImage,
  localeString,
} from "@/sanity/schemas/localeObject";
import menuCategory from "@/sanity/schemas/menuCategory";
import staticPage from "@/sanity/schemas/staticPage";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    localeString,
    localeImage,
    localeFile,
    localeBlockContent,
    documentPage,
    staticPage,
    menuCategory,
  ],
};
