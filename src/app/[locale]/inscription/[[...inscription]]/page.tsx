import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <SignUp />
    </div>
  );
}
