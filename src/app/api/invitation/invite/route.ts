import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { z } from "zod";

import { isAdmin } from "@/src/lib/roles";

const payload = z.object({
  email: z.string(),
  role: z.enum(["copropriétaire", "comité"]),
  ignoreExisting: z.boolean().optional(),
});

export async function POST(request: NextRequest) {
  const authObject = auth();

  // If there is no signed in user, this will return a 404 error
  authObject.protect();

  if (!isAdmin(authObject)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = (await request.json()) as string;
  const parsedBody = payload.safeParse(body);

  if (!parsedBody.success) {
    return new Response("Bad payload", { status: 422 });
  }

  const { email, role, ignoreExisting } = parsedBody.data;

  try {
    await clerkClient().invitations.createInvitation({
      emailAddress: email,
      redirectUrl: `${process.env.IS_PROD ? "https://aphrodite-aful.fr" : "https://clerk.aphrodite-aful.fr"}/inscription`,
      publicMetadata: {
        role: role,
      },
      ignoreExisting,
    });

    revalidatePath("/invitation");

    return NextResponse.json({}, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof ClerkAPIResponseError) {
      return new NextResponse(error.errors.map((e) => e.code).join(","), {
        status: error.status,
      });
    }
  }
}
