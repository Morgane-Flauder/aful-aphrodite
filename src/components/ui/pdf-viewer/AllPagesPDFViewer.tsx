"use client";

import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./pdfViewerStyles.css";

import LoadingDots from "@/src/components/ui/LoadingDots";
import { SM_SCREEN_WIDTH } from "@/src/lib/constants";

// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url,
// ).toString();
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type AllPagesProps = {
  pdf: string;
};
export default function AllPagesPDFViewer({ pdf }: AllPagesProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [isOnDesktop, setIsOnDesktop] = useState<boolean | undefined>();

  useEffect(() => {
    setIsOnDesktop(window.innerWidth >= SM_SCREEN_WIDTH);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return isOnDesktop === undefined ? (
    <LoadingDots />
  ) : (
    <Document
      file={pdf}
      onLoadSuccess={onDocumentLoadSuccess}
      className="!-z-10 !max-w-full"
    >
      {Array.from(new Array(numPages), (el, index) => (
        <Page
          key={`page_${index + 1}`}
          pageNumber={index + 1}
          scale={isOnDesktop ? 1 : 0.4}
          className="mt-5 shadow-md shadow-neutral [&_.react-pdf\_\_Page\_\_textContent]:!border-neutral-content"
        />
      ))}
    </Document>
  );
}
