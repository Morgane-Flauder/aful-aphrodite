import { getStaticPage } from "@/sanity/queries/getStaticPage";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import Title from "@/src/components/ui/Title";

type StaticPageProps = {
  params: { slug: string };
};
export default async function StaticPage({
  params: { slug },
}: StaticPageProps) {
  const staticPage = await getStaticPage({ slug });

  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{staticPage.title}</Title>
      <CustomPortableText blockContent={staticPage.blockContent} />
    </div>
  );
}
