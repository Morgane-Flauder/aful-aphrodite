import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField } from "@/sanity/queries/groqUtils";
import { defaultLanguage } from "@/sanity/schemas/localeObject";

export type DocumentPage = {
  title: string;
  files?: { url: string; mimeType: string }[];
  images?: { url: string }[];
};

export async function getDocumentPage({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "documentPage" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "files": files[]{
                      "url": select(
                          ${currentLocale} == null => ${defaultLanguage.id}.asset->url,
                          ${currentLocale}.asset->url
                          ),
                      "mimeType": select(
                          ${currentLocale} == null => ${defaultLanguage.id}.asset->mimeType,
                          ${currentLocale}.asset->mimeType
                          )
                     },
    "images": images[]{
                        "url": select(
                          ${currentLocale} == null => ${defaultLanguage.id}.asset->url,
                          ${currentLocale}.asset->url
                          )
                      },
  }`;

  return await client.fetch<DocumentPage>(query);
}
