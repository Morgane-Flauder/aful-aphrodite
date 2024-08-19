import { defineField, defineType } from "sanity";

export const defaultLanguage = {
  id: "fr",
  title: "Français 🇫🇷",
  isDefault: true,
};

// Since schemas are code, we can programmatically build
// fields to hold translated values. We'll use this array
// of languages to determine which fields to define.
const supportedLanguages: { id: string; title: string; isDefault?: boolean }[] =
  [
    defaultLanguage,
    { id: "en", title: "Anglais 🇬🇧" },
    { id: "de", title: "Allemand 🇩🇪" },
  ];

export const localeString = defineType({
  title: "texte avec traduction",
  name: "localeString",
  type: "object",
  // Fieldsets can be used to group object fields.
  // Here we omit a fieldset for the "default language",
  // making it stand out as the main field.
  fieldsets: [
    {
      title: "Traductions",
      name: "translations",
      options: { collapsible: true },
    },
  ],
  // Dynamically define one field per language
  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.title,
      name: lang.id,
      type: "string",
      fieldset: lang.isDefault ? undefined : "translations",
      validation: lang.isDefault ? (Rule) => Rule.required() : undefined,
    }),
  ),
});

export const localeImage = defineType({
  title: "image avec traduction",
  name: "localeImage",
  type: "object",
  fieldsets: [
    {
      title: "Traductions",
      name: "translations",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.title,
      name: lang.id,
      type: "image",
      fieldset: lang.isDefault ? undefined : "translations",
      validation: lang.isDefault ? (Rule) => Rule.required() : undefined,
    }),
  ),
  preview: {
    select: {
      title: `${defaultLanguage.id}.asset.originalFilename`,
      image: `${defaultLanguage.id}.asset`,
    },
    prepare({ title, image }) {
      return {
        title: title as string,
        media: image as string,
      };
    },
  },
});

export const localeFile = defineType({
  title: "fichier avec traduction",
  name: "localeFile",
  type: "object",
  fieldsets: [
    {
      title: "Traductions",
      name: "translations",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.title,
      name: lang.id,
      type: "file",
      fieldset: lang.isDefault ? undefined : "translations",
      validation: lang.isDefault ? (Rule) => Rule.required() : undefined,
    }),
  ),
  preview: {
    select: {
      title: `${defaultLanguage.id}.asset.originalFilename`,
    },
  },
});

export const localeBlockContent = defineType({
  title: "Contenu avec traduction",
  name: "localeBlockContent",
  type: "object",
  fieldsets: [
    {
      title: "Traductions",
      name: "translations",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.title,
      name: lang.id,
      type: "array",
      of: [
        { type: "block" },
        { type: "image" },
        { type: "file" },
        { type: "fileLink" },
      ],
      fieldset: lang.isDefault ? undefined : "translations",
      validation: lang.isDefault ? (Rule) => Rule.required() : undefined,
    }),
  ),
});
