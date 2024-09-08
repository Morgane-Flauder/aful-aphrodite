import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactInfo",
  type: "object",
  title: "Coordonnées",
  fields: [
    defineField({
      name: "contactType",
      title: "Type de coordonnée",
      type: "string",
      options: {
        list: [
          { title: "Email", value: "email" },
          { title: "Numéro de téléphone", value: "phone" },
          { title: "Adresse", value: "address" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "content",
      title: "Contenu",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "contactType",
    },
  },
});
