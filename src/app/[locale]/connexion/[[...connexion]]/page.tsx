import { SignIn } from "@clerk/nextjs";

export default function Page() {
  // TODO: button to request invitation
  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <SignIn
        appearance={{
          elements: {
            footerAction: { display: "none" }, // Remove signup link
          },
        }}
      />
    </div>
  );
}
