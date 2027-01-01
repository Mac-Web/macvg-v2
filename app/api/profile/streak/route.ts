import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(): Promise<NextResponse> {
  const session = await getSession();
  if (session) {
    const profile = await prisma.macvgProfile.findUnique({
      where: { userId: session.user.id },
    });
    return NextResponse.json(
      profile ? { streak: profile.streak, last: profile.last } : null,
    );
  }
  return NextResponse.json({});
}
