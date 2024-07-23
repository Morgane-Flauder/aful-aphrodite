import { defaultLanguage } from "@/sanity/schemas/localeObject";

export function getLocalizedField({
  field,
  locale,
}: {
  field: string;
  locale: string;
}) {
  return `select(
      ${field}.${locale} == null => ${field}.${defaultLanguage.id},
      ${field}.${locale}
      )`;
}

export function getVisibility(): string {
  return `select(
      visibility == null => "tous",
      visibility
      )`;
}
