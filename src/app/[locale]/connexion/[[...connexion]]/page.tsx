"use client";

import { SignIn } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";

export default function Page() {
  const { resolvedTheme } = useTheme();

  // TODO: button to request invitation
  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <SignIn
        appearance={{
          ...(resolvedTheme === "dark" && { baseTheme: dark }),
          elements: {
            footerAction: { display: "none" }, // Remove signup link
          },
        }}
      />
    </div>
  );
}
