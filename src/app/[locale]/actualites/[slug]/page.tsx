import { getLocale, getTranslations } from "next-intl/server";

import { getArticle } from "@/sanity/queries/getArticle";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import SanityImage from "@/src/components/ui/SanityImage";
import Title from "@/src/components/ui/Title";
import { formatArticleDate } from "@/src/lib/utils";

type BlogArticleProps = {
  params: { slug: string };
};
export default async function BlogArticle({
  params: { slug },
}: BlogArticleProps) {
  const t = await getTranslations();
  const locale = await getLocale();

  const article = await getArticle({ slug });

  if (!article) {
    return <Title className="text-error">{t("NotFound")}</Title>;
  }

  return (
    <main className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{article.title}</Title>

      <div className="flex w-full max-w-screen-md flex-col gap-10">
        <div className="text-sm">
          {formatArticleDate({ date: article.date, locale })}
        </div>
        <SanityImage sanityImageSource={article.coverImage} />
      </div>

      <CustomPortableText blockContent={article.blockContent} />
    </main>
  );
}
