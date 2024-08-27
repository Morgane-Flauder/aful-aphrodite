import { cn } from "@/src/lib/utils";

type SubTitleProps = {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLHeadingElement>;

export default function SubTitle({
  className,
  children,
  ...props
}: SubTitleProps) {
  return (
    <h2
      {...props}
      className={cn(
        "text-center text-4xl tracking-tighter sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
