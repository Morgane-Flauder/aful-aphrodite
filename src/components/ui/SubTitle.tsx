import { cn } from "@/src/lib/utils";

type TitleProps = {
  className?: string;
  children: React.ReactNode;
};

export default function SubTitle({ className, children }: TitleProps) {
  return (
    <h2
      className={cn(
        "text-center text-4xl tracking-tighter sm:text-start sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
