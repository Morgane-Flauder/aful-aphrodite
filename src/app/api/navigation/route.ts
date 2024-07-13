import type { NextRequest } from "next/server";

import { getStaticPagesMenuItems } from "@/sanity/queries/getStaticPagesMenuItems";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");

  const res = await getStaticPagesMenuItems({
    locale: locale ?? "fr",
  });

  return Response.json(JSON.stringify(res));
}
