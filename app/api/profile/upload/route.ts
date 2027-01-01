import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function POST(request: Request): Promise<NextResponse> {
  const session = await getSession();
  if (session) {
    const params = new URL(request.url).searchParams;
    const type = params.get("type")!;
    const kind = params.get("kind")!;
    const filename = crypto.randomUUID() + "." + type;
    const blob = await put(filename, request.body!, {
      access: "public",
    });
    await prisma.macvgProfile.upsert({
      where: { userId: session.user.id },
      update: {
        banner: kind === "banner" ? blob.url : undefined,
        avatar: kind === "avatar" ? blob.url : undefined,
      },
      create: {
        userId: session.user.id,
        banner: kind === "banner" ? blob.url : undefined,
        avatar: kind === "avatar" ? blob.url : undefined,
      },
    });
    await prisma.macvgAchievement.upsert({
      where: {
        achievementId_userId: {
          achievementId: kind === "banner" ? 19 : 18,
          userId: session.user.id,
        },
      },
      update: {},
      create: {
        type: "profile",
        achievementId: kind === "banner" ? 19 : 18,
        userId: session.user.id,
      },
    });
    revalidatePath("/profile");
  }
  return NextResponse.json({});
}
