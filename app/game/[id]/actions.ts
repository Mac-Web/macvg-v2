"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function createComment(
  content: string,
  name: string,
  gameId: number,
) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.gameComment.create({
        data: { name, content, gameId, userId: session.user.id },
      });
      revalidatePath(`/game/${gameId}`);
    }
  } catch (err) {
    console.error(err);
  }
}

export async function likeComment(id: string, gameId: number, liking: boolean) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.gameComment.update({
        where: { id },
        data: {
          likes: liking
            ? { connect: { id: session.user.id } }
            : { disconnect: { id: session.user.id } },
        },
      });
      revalidatePath(`/game/${gameId}`);
    }
  } catch (err) {
    console.error(err);
  }
}
