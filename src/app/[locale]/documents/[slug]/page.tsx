import dynamic from "next/dynamic";
import Image from "next/image";

import { getDocumentPage } from "@/sanity/queries/getDocumentPage";

const AllPagesPDFViewer = dynamic(
  () => import("@/src/components/ui/pdf-viewer/AllPagesPDFViewer"),
  { ssr: false },
);

const SinglePagePDFViewer = dynamic(
  () => import("@/src/components/ui/pdf-viewer/SinglePagePDFViewer"),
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
    <div className="flex flex-col items-center gap-10">
      <h1 className="text-center text-5xl tracking-tighter sm:text-6xl">
        {documentPage.title}
      </h1>
      {documentPage.images && documentPage.images.length > 0 && (
        <div className="flex flex-col items-center gap-5">
          {documentPage.images.map((image) => (
            <Image
              key={image.url}
              src={image.url}
              alt={image.url}
              width={800}
              height={800}
              className="rounded-md border-[1px] border-neutral-content shadow-md shadow-neutral"
            />
          ))}
        </div>
      )}
      {documentPage.files &&
        (documentPage.files.length === 1 ? (
          <AllPagesPDFViewer
            key={documentPage.files[0].url}
            pdfUrl={documentPage.files[0].url}
          />
        ) : (
          documentPage.files.map((file) => (
            <SinglePagePDFViewer key={file.url} pdfUrl={file.url} />
          ))
        ))}
    </div>
  );
}
