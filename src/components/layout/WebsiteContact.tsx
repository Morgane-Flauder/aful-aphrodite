import Image from "next/image";
import { SignedIn } from "@clerk/nextjs";

import { Link } from "@/src/navigation";

export default function WebsiteContact({
  photoSize,
  displayEmail,
}: {
  photoSize?: number;
  displayEmail?: boolean;
}) {
  return (
    <div className="card card-bordered flex flex-grow flex-col items-center gap-6 bg-base-200 px-12 py-8">
      <Image
        src="/assets/images/photo-guy.jpeg"
        alt="Picture of Guy Flauder"
        className="rounded-full border-2 border-primary"
        width={photoSize ?? 200}
        height={photoSize ?? 200}
      />
      <div className="text-nowrap text-xl tracking-tight">Guy Flauder</div>
      {displayEmail && (
        <SignedIn>
          <Link
            className="link"
            href="mailto:gflauder1@gmail.com"
            target="_blank"
          >
            gflauder1@gmail.com
          </Link>
        </SignedIn>
      )}
    </div>
  );
}
