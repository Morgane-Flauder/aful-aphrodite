import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "article",
  type: "document",
  title: "Article de blog",
  fields: [
    defineField({
      name: "title",
      title: "Titre de l'article",
      type: "localeString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Image de couverture",
      type: "image",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "blockContent",
      title: "Contenu de l'article",
      type: "localeBlockContent",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "datetime",
      initialValue: new Date().toISOString(),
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
