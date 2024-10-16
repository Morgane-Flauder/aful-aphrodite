import { ReactNode } from "react";
import dynamic from "next/dynamic";
import { PortableTextComponents } from "@portabletext/react";
import {
  getFileAsset,
  SanityFileSource,
  SanityImageSource,
} from "@sanity/asset-utils";

import { dataset, projectId } from "@/sanity/env";
import SanityImage from "@/src/components/ui/SanityImage";
import { Link } from "@/src/navigation";

const AllPagesPDFViewer = dynamic(
  () => import("@/src/components/ui/pdf-viewer/AllPagesPDFViewer"),
  { ssr: false },
);

export const customPortableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImageSource }) => {
      return <SanityImage sanityImageSource={value} alt="Image" />;
    },
    file: ({ value }: { value: SanityFileSource }) => {
      const asset = getFileAsset(value, { projectId, dataset });
      if (asset.extension === "pdf") {
        return <AllPagesPDFViewer pdfUrl={asset.url} />;
      }
      if (asset.extension === "mp4") {
        return <video src={asset.url} controls></video>;
      }
    },
    fileLink: ({
      value,
    }: {
      value: { name: string; file: SanityFileSource };
    }) => {
      const asset = getFileAsset(value.file, { projectId, dataset });
      return (
        <Link href={asset.url} target="_blank" className="flex w-fit">
          {value.name}
        </Link>
      );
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
