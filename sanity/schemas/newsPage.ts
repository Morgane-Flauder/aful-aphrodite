import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "newsPage",
  type: "document",
  title: "Page principale du blog",
  fields: [
    defineField({
      name: "title",
      title: "Titre de la page",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subTitle",
      title: "Sous-titre de la page",
      type: "localeString",
      options: { collapsible: true, collapsed: true },
    }),
    defineField({
      name: "blockContent",
      title: "Contenu de la page",
      type: "localeBlockContent",
      options: { collapsible: true, collapsed: true },
    }),
  ],
  preview: {
    select: {
      title: `title.${defaultLanguage.id}`,
    },
  },
});
