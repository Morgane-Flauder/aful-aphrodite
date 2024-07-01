import { defineField, defineType } from "sanity";

import { defaultLanguage } from "@/sanity/schemas/localeObject";

export default defineType({
  name: "documentPage",
  type: "document",
  title: "Page de documents",
  fields: [
    defineField({
      name: "title",
      title: "Titre de la page",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "visibility",
      title: "Visibilité",
      type: "string",
      options: {
        list: ["tous", "copropriétaire", "comité"],
        layout: "radio",
      },
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "localeImage" }],
    }),
    defineField({
      name: "files",
      title: "Documents",
      type: "array",
      of: [{ type: "localeFile" }],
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
  },
});
