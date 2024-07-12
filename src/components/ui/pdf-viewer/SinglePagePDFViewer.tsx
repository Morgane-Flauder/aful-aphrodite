"use client";

import React, { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { FiArrowLeft, FiArrowRight } from "rocketicons/fi";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./pdfViewerStyles.css";

import { Badge, Button, Loading } from "react-daisyui";

import { SM_SCREEN_WIDTH } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type SinglePagePDFViewerProps = {
  pdfUrl: string;
};

export default function SinglePagePDFViewer({
  pdfUrl,
}: SinglePagePDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isOnDesktop, setIsOnDesktop] = useState<boolean | undefined>();

  const pageRef = useRef<HTMLDivElement>(null);
  const [pageHeight, setPageHeight] = useState<number | undefined>();

  useEffect(() => {
    setIsOnDesktop(window.innerWidth >= SM_SCREEN_WIDTH);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function previousPage() {
    setPageNumber((prevPageNumber) => prevPageNumber - 1);
  }

  function nextPage() {
    setPageNumber((prevPageNumber) => prevPageNumber + 1);
  }

  return isOnDesktop === undefined ? (
    <Loading />
  ) : (
    // We set a minHeight equal to the page height to prevent display "jumping" when loading a new page
    // because the div is empty
    <div className="relative mx-auto w-fit" style={{ minHeight: pageHeight }}>
      <Document
        file={pdfUrl}
        loading={<Loading />}
        onLoadSuccess={onDocumentLoadSuccess}
        className="!max-w-full"
      >
        <Page
          pageNumber={pageNumber}
          loading={<Loading />}
          onLoadSuccess={() => setPageHeight(pageRef.current?.offsetHeight)}
          inputRef={pageRef}
          scale={isOnDesktop ? 1 : 0.5}
          className="!z-10 shadow-md shadow-neutral [&_.react-pdf\_\_Page\_\_textContent]:!border-neutral-content"
        />
      </Document>
      {numPages && numPages > 1 && (
        <div className="absolute bottom-2 left-0 right-0 !z-20 flex flex-col items-center">
          <div className="flex flex-row items-center gap-4">
            <Button
              onClick={previousPage}
              color="secondary"
              shape="circle"
              className={cn(
                "h-7 min-h-7 w-7 sm:h-10 sm:min-h-10 sm:w-10",
                (numPages === 1 || pageNumber <= 1) && "invisible",
              )}
            >
              <FiArrowLeft className="icon-secondary-content-sm sm:icon-secondary-content-base" />
            </Button>
            <Badge color="secondary" className="px-2 py-0.5 sm:p-3">
              <p className="text-[10px] text-secondary-content sm:text-xs">
                {pageNumber || (numPages ? 1 : "--")} / {numPages || "--"}
              </p>
            </Badge>
            <Button
              onClick={nextPage}
              color="secondary"
              shape="circle"
              className={cn(
                "h-7 min-h-7 w-7 sm:h-10 sm:min-h-10 sm:w-10",
                numPages &&
                  (numPages === 1 || pageNumber >= numPages) &&
                  "invisible",
              )}
            >
              <FiArrowRight className="icon-secondary-content-sm sm:icon-secondary-content-base" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
