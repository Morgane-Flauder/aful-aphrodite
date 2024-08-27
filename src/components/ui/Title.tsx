import { cn } from "@/src/lib/utils";

type TitleProps = {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLHeadingElement>;

export default function Title({ className, children, ...props }: TitleProps) {
  return (
    <h1
      {...props}
      className={cn(
        "text-center text-5xl tracking-tighter sm:text-6xl",
        className,
      )}
    >
      {children}
    </h1>
  );
}
