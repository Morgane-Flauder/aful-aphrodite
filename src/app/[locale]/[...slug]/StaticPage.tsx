import { StaticPage as StaticPageType } from "@/sanity/queries/getStaticPage";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import Title from "@/src/components/ui/Title";

type StaticPageProps = {
  staticPage: StaticPageType;
};

export function StaticPage({ staticPage }: StaticPageProps) {
  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{staticPage.title}</Title>
      <CustomPortableText blockContent={staticPage.blockContent} />
    </div>
  );
}
