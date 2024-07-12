import { PortableText, PortableTextBlock } from "@portabletext/react";

import { customPortableTextComponents } from "@/src/components/ui/portable-text/CustomPortableTextComponents";

type CustomPortableTextProps = {
  blockContent: PortableTextBlock[];
};

export default function CustomPortableText({
  blockContent,
}: CustomPortableTextProps) {
  return (
    <div className="prose sm:prose-lg prose-img:mx-auto md:prose-img:!w-10/12">
      <PortableText
        value={blockContent}
        components={customPortableTextComponents}
      />
    </div>
  );
}
