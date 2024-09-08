import React from "react";
import { PortableText, PortableTextBlock } from "@portabletext/react";

import { customPortableTextComponents } from "@/src/components/ui/portable-text/CustomPortableTextComponents";
import { cn } from "@/src/lib/utils";

type CustomPortableTextProps = {
  blockContent: PortableTextBlock[];
} & React.HTMLAttributes<HTMLDivElement>;

export default function CustomPortableText({
  blockContent,
  ...props
}: CustomPortableTextProps) {
  return (
    <div
      className={cn(
        "prose sm:prose-lg prose-img:mx-auto md:prose-img:!w-10/12",
        props.className,
      )}
    >
      <PortableText
        value={blockContent}
        components={customPortableTextComponents}
      />
    </div>
  );
}
