import { DocumentIcon, DocumentsIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "staticPage",
  type: "document",
  title: "Page statique",
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: "title",
      title: "Titre de la page",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "blockContent",
      title: "Contenu de la page",
      type: "localeBlockContent",
    }),
    defineField({
      name: "slug",
      title: "slug",
      type: "slug",
      options: {
        source: `title.${defaultLanguage.id}`,
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: `title.${defaultLanguage.id}`,
    },
    prepare({ title }) {
      return {
        title: title as string,
        media: DocumentIcon,
      };
    },
  },
});
