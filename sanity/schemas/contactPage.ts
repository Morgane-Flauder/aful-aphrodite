import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "contactPage",
  type: "document",
  title: "Page de coordonnées",
  fields: [
    defineField({
      name: "title",
      title: "Titre de la page",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "contactInfos",
      title: "Coordonnées",
      type: "array",
      of: [{ type: "contactInfo" }],
      validation: (Rule) => Rule.required(),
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
