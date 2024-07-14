import type { NextRequest } from "next/server";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");

  const res = await getCategoryInfos({
    locale: locale ?? "fr",
  });

  return Response.json(JSON.stringify(res));
}
