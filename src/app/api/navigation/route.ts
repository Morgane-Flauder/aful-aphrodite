import type { NextRequest } from "next/server";

import { getNavigationItemsInfos } from "@/sanity/queries/getNavigationItemsInfos";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");

  const res = await getNavigationItemsInfos({
    locale: locale ?? "fr",
  });

  return Response.json(JSON.stringify(res));
}
