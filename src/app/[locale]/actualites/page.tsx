import { getTranslations } from "next-intl/server";

import { getArticles } from "@/sanity/queries/getArticles";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import Page from "@/src/components/ui/Page";

export default async function Blog() {
  const t = await getTranslations("Blog");

  const articles = await getArticles();

  return (
    <Page title={t("title")}>
      <ArticleGrid articles={articles} />
    </Page>
  );
}
