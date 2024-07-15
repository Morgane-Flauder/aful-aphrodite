import { getTranslations } from "next-intl/server";

import { getCategoryPageInfo } from "@/sanity/queries/getCategoryPageInfo";
import { getStaticPage } from "@/sanity/queries/getStaticPage";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import Title from "@/src/components/ui/Title";
import { Link, redirect } from "@/src/navigation";

type StaticPageProps = {
  params: { slug: string[] };
};
export default async function StaticPage({
  params: { slug },
}: StaticPageProps) {
  const t = await getTranslations();

  const staticPage = await getStaticPage({ slug: slug[slug.length - 1] });

  if (!staticPage) {
    const categoryPageInfo = await getCategoryPageInfo({ slug: slug[0] });

    if (!categoryPageInfo) {
      return <Title className="text-error">{t("NotFound")}</Title>;
    }

    return (
      <main className="flex flex-col items-center gap-10 sm:gap-16">
        <Title>{categoryPageInfo.title}</Title>
        <div className=" flex flex-col gap-2">
          {categoryPageInfo.staticPages.map((staticPage) => (
            <Link
              key={staticPage.slug}
              href={`/${slug[0]}/${staticPage.slug}`}
              className="link"
            >
              {staticPage.title}
            </Link>
          ))}
        </div>
      </main>
    );
  }

  if (staticPage.menuCategorySlug && staticPage.menuCategorySlug !== slug[0]) {
    redirect(`/${staticPage.menuCategorySlug}/${slug[slug.length - 1]}`);
  }

  return (
    <main className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{staticPage.title}</Title>
      <CustomPortableText blockContent={staticPage.blockContent} />
    </main>
  );
}
