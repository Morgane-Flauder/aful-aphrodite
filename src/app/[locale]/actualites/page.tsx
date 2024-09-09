import React from "react";

import { getArticles } from "@/sanity/queries/getArticles";
import { getNewsPage } from "@/sanity/queries/getNewsPage";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import ErrorPage from "@/src/components/ui/ErrorPage";
import LoadingError from "@/src/components/ui/LoadingError";
import Page from "@/src/components/ui/Page";

export default async function Blog() {
  const { data: articles, errors } = await getArticles();
  const { data: newsPage } = await getNewsPage();

  if (errors || !newsPage) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  return (
    <Page title={newsPage.title}>
      <ArticleGrid articles={articles} />
    </Page>
  );
}
