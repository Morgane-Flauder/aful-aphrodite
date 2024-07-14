import { cn } from "@/src/lib/utils";

type TitleProps = {
  className?: string;
  children: React.ReactNode;
};

export default function Title({ className, children }: TitleProps) {
  return (
    <h1
      className={cn(
        "text-center text-5xl tracking-tighter sm:text-6xl",
        className,
      )}
    >
      {children}
    </h1>
  );
}
