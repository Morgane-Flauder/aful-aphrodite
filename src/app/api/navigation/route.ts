import type { NextRequest } from "next/server";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";
import { Role } from "@/src/lib/types";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");
  const visibility = URLSearchParams.get("visibility");

  const res = await getCategoryInfos({
    locale: locale ?? "fr",
    visibility: (visibility ?? "all") as Role,
  });

  return Response.json(JSON.stringify(res));
}
