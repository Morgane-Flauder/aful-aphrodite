import { RedirectType } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getCategoryPageInfo } from "@/sanity/queries/getCategoryPageInfo";
import { getStaticPage } from "@/sanity/queries/getStaticPage";
import { CategoryPageInfo } from "@/src/app/[locale]/[...slug]/CategoryPageInfos";
import ProtectedPage from "@/src/app/[locale]/[...slug]/ProtectedPage";
import { StaticPage } from "@/src/app/[locale]/[...slug]/StaticPage";
import Title from "@/src/components/ui/Title";
import { redirect } from "@/src/navigation";

type PageProps = {
  params: { slug: string[] };
};
export default async function Page({ params: { slug } }: PageProps) {
  const t = await getTranslations("Error");

  const staticPage = await getStaticPage({ slug: slug[slug.length - 1] });

  if (staticPage) {
    if (
      staticPage.menuCategorySlug &&
      staticPage.menuCategorySlug !== slug[0]
    ) {
      redirect(
        `/${staticPage.menuCategorySlug}/${slug[slug.length - 1]}`,
        RedirectType.replace,
      );
    }

    return (
      <ProtectedPage visibility={staticPage.visibility}>
        <StaticPage staticPage={staticPage} />
      </ProtectedPage>
    );
  }

  const categoryPageInfo = await getCategoryPageInfo({ slug: slug[0] });

  if (!categoryPageInfo) {
    return <Title className="text-error">{t("notFound")}</Title>;
  }

  if (slug.length > 1) {
    redirect(`/${slug[0]}`, RedirectType.replace);
  }

  return (
    <ProtectedPage visibility={categoryPageInfo.visibility}>
      <CategoryPageInfo categoryPageInfo={categoryPageInfo} />
    </ProtectedPage>
  );
}
