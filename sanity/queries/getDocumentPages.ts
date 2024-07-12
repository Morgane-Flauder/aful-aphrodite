import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { defaultLanguage } from "@/sanity/schemas/localeObject";
import { Visibility } from "@/src/lib/types";

export type DocumentPage = {
  title: string;
  slug: string;
  visibility?: Visibility;
};

export async function getDocumentPages({ locale }: { locale?: string }) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "documentPage"]
  {
    "title": select(
      title.${currentLocale} == null => title.${defaultLanguage.id},
      title.${currentLocale}
      ),
     "slug": slug.current,
     visibility,
  } | order(title asc)`;

  return await client.fetch<DocumentPage[]>(
    query,
    {},
    {
      next: {
        revalidate: 30, // look for updates to revalidate cache every 5min
      },
    },
  );
}
