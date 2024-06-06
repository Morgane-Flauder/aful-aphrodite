import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { defaultLanguage } from "@/sanity/schemas/localeString";

export type DocumentPage = {
  title: string;
  files: { url: string; mimeType: string }[];
};

export async function getDocumentPage({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "documentPage" && slug.current == "${slug}"][0]
  {
    "title": select(
      title.${currentLocale} == null => title.${defaultLanguage.id},
      title.${currentLocale}
      ),
      "files": files[].asset->{url, mimeType}
  }`;

  return await client.fetch<DocumentPage>(query);
}
