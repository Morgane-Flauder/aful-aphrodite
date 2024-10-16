import React from "react";

import { getHomePage } from "@/sanity/queries/getHomePage";
import ErrorPage from "@/src/components/ui/ErrorPage";
import H3 from "@/src/components/ui/H3";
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
      {homePage.subTitle && <H3>{homePage.subTitle}</H3>}
      <SanityImage sanityImageSource={homePage.coverImage} priority={true} />
      {homePage.blockContent && (
        <CustomPortableText blockContent={homePage.blockContent} />
      )}
    </Page>
  );
}
