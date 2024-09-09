import type { SchemaTypeDefinition } from "sanity";

import article from "./schemas/article";
import contactInfo from "./schemas/contactInfo";
import fileLink from "./schemas/fileLink";
import homePage from "./schemas/homePage";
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
    fileLink,
    localeBlockContent,
    staticPage,
    menuCategory,
    article,
    contactInfo,
    homePage,
  ],
};
