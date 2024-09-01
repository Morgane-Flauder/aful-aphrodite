import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "menuCategory",
  type: "document",
  title: "Catégorie du menu",
  fields: [
    defineField({
      name: "title",
      title: "Titre de la catégorie",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "visibility",
      title: "Visibilité",
      type: "string",
      initialValue: "all",
      options: {
        list: [
          { title: "Tous", value: "all" },
          { title: "Copropriétaire", value: "coowner" },
          { title: "Délégué", value: "representative" },
          { title: "Comité", value: "committee" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "staticPages",
      title: "Pages de la catégorie",
      type: "array",
      of: [{ type: "reference", to: [{ type: "staticPage" }] }],
      validation: (Rule) => Rule.required(),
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
