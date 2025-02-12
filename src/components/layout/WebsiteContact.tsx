import Image from "next/image";

import { Link } from "@/src/navigation";

export default function WebsiteContact() {
  return (
    <div className="card card-bordered flex flex-grow flex-col items-center gap-6 bg-base-200 px-12 py-8">
      <Image
        src="/assets/images/photo-guy.jpeg"
        alt="Picture of Guy Flauder"
        className="rounded-full border-2 border-primary"
        width={200}
        height={200}
      />
      <div className="text-xl tracking-tight">Guy Flauder</div>
      <div className="flex flex-col items-center gap-1">
        <Link
          className="link"
          href="mailto:gflauder1@gmail.com"
          target="_blank"
        >
          gflauder1@gmail.com
        </Link>
      </div>
    </div>
  );
}
