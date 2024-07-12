"use client";

import Image from "next/image";
import { SanityImageSource } from "@sanity/asset-utils";
import { useNextSanityImage } from "next-sanity-image";

import { client } from "@/sanity/lib/client";
import { cn } from "@/src/lib/utils";

type SanityImageProps = {
  sanityImageSource: SanityImageSource;
  className?: string;
};

export default function SanityImage({
  sanityImageSource,
  className,
}: SanityImageProps) {
  const imageProps = useNextSanityImage(client, sanityImageSource);

  return (
    <Image
      {...imageProps}
      alt={imageProps.src}
      layout="responsive"
      sizes="(max-width: 800px) 100vw, 800px"
      className={cn(
        "rounded-md border-[1px] border-neutral-content shadow-md shadow-neutral",
        className,
      )}
    />
  );
}
