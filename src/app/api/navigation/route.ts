import type { NextRequest } from "next/server";

import { getDocumentPages } from "@/sanity/queries/getDocumentPages";

export async function GET(request: NextRequest) {
  const URLSearchParams = request.nextUrl.searchParams;
  const locale = URLSearchParams.get("locale");

  const res = await getDocumentPages({
    locale: locale ?? "fr",
  });

  const data = JSON.stringify(res);
  return Response.json({ data });
}
