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
  title: "Localized string",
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
