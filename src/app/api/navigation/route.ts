import type { NextRequest } from "next/server";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";
import { Visibility } from "@/src/lib/types";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");
  const visibility = URLSearchParams.get("visibility");

  const res = await getCategoryInfos({
    locale: locale ?? "fr",
    visibility: (visibility ?? "tous") as Visibility,
  });

  return Response.json(JSON.stringify(res));
}
