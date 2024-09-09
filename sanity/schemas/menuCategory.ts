import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

const VISIBILITY = [
  { title: "Tous", value: "all" },
  { title: "Copropriétaire", value: "coowner" },
  { title: "Délégué", value: "delegate" },
  { title: "Comité", value: "committee" },
];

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
        list: VISIBILITY,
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
      visibility: "visibility",
    },
    prepare({ title, visibility }) {
      return {
        title: title as string,
        subtitle: VISIBILITY.flatMap((option) =>
          option.value === visibility ? [option.title] : [],
        )[0],
      };
    },
  },
});
