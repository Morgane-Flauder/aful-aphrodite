import React from "react";

import { getHomePage } from "@/sanity/queries/getHomePage";
import ErrorPage from "@/src/components/ui/ErrorPage";
import H2 from "@/src/components/ui/H2";
import LoadingError from "@/src/components/ui/LoadingError";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import SanityImage from "@/src/components/ui/SanityImage";

import Page from "../ui/Page";

export default async function HomePage() {
  const { data: homePage, errors } = await getHomePage();

  if (errors || !homePage) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  return (
    <Page title={homePage.title}>
      {homePage.subTitle && <H2>{homePage.subTitle}</H2>}
      <SanityImage
        sanityImageSource={homePage.coverImage}
        priority={true}
        alt={homePage.title}
      />
      {homePage.blockContent && (
        <CustomPortableText blockContent={homePage.blockContent} />
      )}
    </Page>
  );
}
