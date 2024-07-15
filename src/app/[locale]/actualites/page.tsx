import { getTranslations } from "next-intl/server";

import { getArticles } from "@/sanity/queries/getArticles";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import Title from "@/src/components/ui/Title";

export default async function Blog() {
  const t = await getTranslations("Blog");

  const articles = await getArticles();

  return (
    <main className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{t("title")}</Title>
      <ArticleGrid articles={articles} />
    </main>
  );
}
