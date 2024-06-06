import dynamic from "next/dynamic";

import { getDocumentPage } from "@/sanity/queries/getDocumentPage";

const AllPages = dynamic(
  () => import("@/src/components/ui/pdf-viewer/AllPagesPDFViewer"),
  { ssr: false },
);

type DocumentPageProps = {
  params: { slug: string };
};
export default async function documentPage({
  params: { slug },
}: DocumentPageProps) {
  const documentPage = await getDocumentPage({ slug });

  return (
    <div className="flex flex-col items-center gap-5">
      <h1 className="text-center text-5xl tracking-tighter sm:text-6xl">
        {documentPage.title}
      </h1>
      {documentPage.files.map((file) => (
        <AllPages key={file.url} pdf={file.url} />
      ))}
    </div>
  );
}
