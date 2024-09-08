import { PortableTextBlock } from "@portabletext/react";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { ContactType, Role } from "@/src/lib/types";

import { getLocalizedField, getVisibility } from "./groqUtils";

export type StaticPage = {
  title: string;
  blockContent: PortableTextBlock[];
  menuCategorySlug?: string;
  visibility: Role;
  contactInfos?: {
    contactType: ContactType;
    content: PortableTextBlock[];
  }[];
};

export async function getStaticPage({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "staticPage" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
    "menuCategorySlug": *[_type == "menuCategory" && references(^._id)][0]{slug}.slug.current,
    "visibility": *[_type == "menuCategory" && references(^._id)][0]{"visibility": ${getVisibility()}}.visibility,
    "contactInfos": contactInfos[]{ contactType, content }
  }`;

  try {
    const data = await client.fetch<StaticPage | null>(query);
    return { data: data };
  } catch (error: unknown) {
    return { errors: error };
  }
}
