import { LinkIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export default defineType({
  name: "fileLink",
  type: "object",
  title: "File Link",
  fields: [
    defineField({
      name: "name",
      title: "Nom du fichier",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "file",
      title: "Fichier",
      type: "file",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "name",
    },
    prepare: ({ title }) => ({
      title: title as string,
      media: LinkIcon,
    }),
  },
});
