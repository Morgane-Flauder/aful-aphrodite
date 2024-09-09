import { DocumentIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

import { defaultLanguage } from "./localeObject";

export default defineType({
  name: "homePage",
  type: "document",
  title: "Page d'accueil",
  icon: DocumentIcon,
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
    }),
    defineField({
      name: "coverImage",
      title: "Image de couverture",
      type: "image",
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
