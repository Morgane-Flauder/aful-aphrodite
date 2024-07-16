import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField, getVisibility } from "@/sanity/queries/groqUtils";
import { Visibility } from "@/src/lib/types";

export type DocumentPage = {
  title: string;
  slug: string;
  visibility: Visibility;
};

export async function getDocumentPages({ locale }: { locale?: string } = {}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "documentPage"]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
     "slug": slug.current,
     "visibility": ${getVisibility()},
  } | order(title asc)`;

  return await client.fetch<DocumentPage[]>(
    query,
    {},
    {
      next: {
        revalidate: 60, // look for updates to revalidate cache every min
      },
    },
  );
}
