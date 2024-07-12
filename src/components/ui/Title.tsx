type TitleProps = {
  children: React.ReactNode;
};

export default function Title({ children }: TitleProps) {
  return (
    <h1 className="text-center text-5xl tracking-tighter sm:text-6xl">
      {children}
    </h1>
  );
}
