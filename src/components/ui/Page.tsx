import React from "react";

import Title from "@/src/components/ui/Title";
import { cn } from "@/src/lib/utils";

type PageProps = {
  title?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export default function Page({ title, children, ...props }: PageProps) {
  return (
    <div
      {...props}
      className={cn(
        "flex w-full flex-col items-center gap-10 sm:gap-16",
        props.className,
      )}
    >
      {title && <Title>{title}</Title>}
      {children}
    </div>
  );
}
