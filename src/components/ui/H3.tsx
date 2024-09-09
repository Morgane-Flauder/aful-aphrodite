import { cn } from "@/src/lib/utils";

type SubTitleProps = {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLHeadingElement>;

export default function H3({ className, children, ...props }: SubTitleProps) {
  return (
    <h3
      {...props}
      className={cn(
        "text-center text-2xl tracking-tighter sm:text-3xl",
        className,
      )}
    >
      {children}
    </h3>
  );
}
