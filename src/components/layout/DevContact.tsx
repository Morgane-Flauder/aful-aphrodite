import { getTranslations } from "next-intl/server";

import { Link } from "@/src/navigation";

export default async function DevContact() {
  const t = await getTranslations("Footer");

  return (
    <div className="flex flex-col justify-between gap-2 sm:flex-row">
      <div className="flex items-center gap-1 sm:gap-2">
        <div className="prose-sm">
          {t("createdBy")}{" "}
          <Link
            className="link"
            href="mailto:gflauder1@gmail.com"
            target="_blank"
          >
            Guy Flauder
          </Link>
          {t("developedBy")}{" "}
          <Link
            className="link"
            href="https://www.linkedin.com/in/morgane-f-055b9541/"
            target="_blank"
          >
            Morgane Flauder
          </Link>
        </div>
      </div>
    </div>
  );
}
