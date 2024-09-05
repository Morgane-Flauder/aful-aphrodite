import { PortableTextBlock } from "@portabletext/react";
import { SanityImageSource } from "@sanity/asset-utils";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";

import { getLocalizedField } from "./groqUtils";

export async function getArticle({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "article" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
    date,
    coverImage,
  }`;

  try {
    const article = await client.fetch<{
      title: string;
      date: string;
      coverImage: SanityImageSource;
      blockContent: PortableTextBlock[];
    } | null>(query);
    return {
      data: article ? { ...article, date: new Date(article.date) } : null,
    };
  } catch (error: unknown) {
    return { errors: error };
  }
}
