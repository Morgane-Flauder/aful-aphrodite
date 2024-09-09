import { PortableTextBlock } from "@portabletext/react";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";

import { getLocalizedField } from "./groqUtils";

export type NewsPage = {
  title: string;
  subTitle?: string;
  blockContent?: PortableTextBlock[];
};

export async function getNewsPage() {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "newsPage"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "subTitle": ${getLocalizedField({ field: "subTitle", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
  }`;

  try {
    const data = await client.fetch<NewsPage>(query);
    return { data: data };
  } catch (error: unknown) {
    return { errors: error };
  }
}
