import type { SchemaTypeDefinition } from "sanity";

import documentPage from "./schemas/documentPage";
import {
  localeBlockContent,
  localeFile,
  localeImage,
  localeString,
} from "./schemas/localeObject";
import menuCategory from "./schemas/menuCategory";
import staticPage from "./schemas/staticPage";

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
