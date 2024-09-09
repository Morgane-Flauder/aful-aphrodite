import { PortableTextBlock } from "@portabletext/react";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { ContactType } from "@/src/lib/types";

import { getLocalizedField } from "./groqUtils";

export type ContactPage = {
  title: string;
  contactInfos: {
    contactType: ContactType;
    content: PortableTextBlock[];
  }[];
  blockContent?: PortableTextBlock[];
};

export async function getContactPage() {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "contactPage"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
    "contactInfos": contactInfos[]{ contactType, content }
  }`;

  try {
    const data = await client.fetch<ContactPage>(query);
    return { data: data };
  } catch (error: unknown) {
    return { errors: error };
  }
}
