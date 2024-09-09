import { PortableTextBlock } from "@portabletext/react";
import { SanityImageSource } from "@sanity/asset-utils";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";

import { getLocalizedField } from "./groqUtils";

export type HomePage = {
  title: string;
  subTitle?: string;
  coverImage: SanityImageSource;
  blockContent?: PortableTextBlock[];
};

export async function getHomePage() {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "homePage"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "subTitle": ${getLocalizedField({ field: "subTitle", locale: currentLocale })},
    coverImage,
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
  }`;

  try {
    const data = await client.fetch<HomePage>(query);
    return { data: data };
  } catch (error: unknown) {
    return { errors: error };
  }
}
