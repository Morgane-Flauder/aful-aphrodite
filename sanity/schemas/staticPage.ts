import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "staticPage",
  type: "document",
  title: "Page statique",
  fields: [
    defineField({
      name: "title",
      title: "Titre de la page",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Catégorie (optionnelle)",
      type: "reference",
      to: [{ type: "menuCategory" }],
    }),
    defineField({
      name: "blockContent",
      title: "Contenu de la page",
      type: "localeBlockContent",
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
