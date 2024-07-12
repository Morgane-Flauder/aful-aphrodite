import { ReactNode } from "react";
import dynamic from "next/dynamic";
import { PortableTextComponents } from "@portabletext/react";
import {
  getFile,
  SanityFileSource,
  SanityImageSource,
} from "@sanity/asset-utils";

import { dataset, projectId } from "@/sanity/env";
import SanityImage from "@/src/components/ui/SanityImage";
import { Link } from "@/src/navigation";

const SinglePagePDFViewer = dynamic(
  () => import("@/src/components/ui/pdf-viewer/SinglePagePDFViewer"),
  { ssr: false },
);

export const customPortableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImageSource }) => {
      return <SanityImage sanityImageSource={value} />;
    },
    file: ({ value }: { value: SanityFileSource }) => {
      const file = getFile(value, { projectId, dataset });
      if (file.asset.extension === "pdf") {
        return <SinglePagePDFViewer pdfUrl={file.asset.url} />;
      }
    },
  },
  marks: {
    link: ({
      children,
      value,
    }: {
      children: ReactNode;
      value?: { href: string };
    }) => {
      if (!value) return null;

      const rel = value.href.startsWith("/")
        ? undefined
        : "noreferrer noopener";
      return (
        <Link href={value.href} target="_blank" rel={rel}>
          {children}
        </Link>
      );
    },
  },
};
