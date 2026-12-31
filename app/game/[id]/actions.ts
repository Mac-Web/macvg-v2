"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function createComment(
  content: string,
  name: string,
  gameId: number | string,
) {
  try {
    const session = await getSession();
    if (typeof gameId === "number") {
      await prisma.gameComment.create({
        data: {
          name,
          content,
          gameId,
          userId: session ? session.user.id : null,
        },
      });
    } else {
      console.log("PROFILE ID", gameId);
      await prisma.profileComment.create({
        data: {
          userId: session ? session.user.id : null,
          content,
          profileId: gameId,
          name,
        },
      });
    }
    revalidatePath(`/game/${gameId}`);
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function likeComment(
  id: string,
  gameId: number,
  liking: boolean,
  profile?: boolean,
) {
  try {
    const session = await getSession();
    if (session) {
      if (profile) {
        await prisma.profileComment.update({
          where: { id },
          data: {
            likes: liking
              ? { connect: { id: session.user.id } }
              : { disconnect: { id: session.user.id } },
          },
        });
        revalidatePath("/profile");
      } else {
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
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function editComment(
  id: string,
  content: string,
  profile?: boolean,
) {
  try {
    const session = await getSession();
    if (session && content.trim().length > 0) {
      if (profile) {
        await prisma.profileComment.update({
          where: { id, userId: session.user.id },
          data: { content },
        });
        revalidatePath("/profile");
      } else {
        const comment = await prisma.gameComment.update({
          where: { id, userId: session.user.id },
          data: { content },
        });
        revalidatePath(`/game/${comment.gameId}`);
      }
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function deleteComment(id: string, profile?: boolean) {
  try {
    const session = await getSession();
    if (session) {
      if (profile) {
        await prisma.profileComment.delete({
          where: { id, userId: session.user.id },
        });
        revalidatePath("/profile");
      } else {
        const comment = await prisma.gameComment.delete({
          where: { id, userId: session.user.id },
        });
        revalidatePath(`/game/${comment.gameId}`);
      }
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function favoriteGame(id: number, favoriting: boolean) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          favoriteGames:
            favoriting && !session.user.favoriteGames.includes(id)
              ? [...session.user.favoriteGames, id]
              : !favoriting
                ? session.user.favoriteGames.filter((g) => g !== id)
                : undefined,
        },
      });
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function clearFavorites() {
  try {
    const session = await getSession();
    if (session) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          favoriteGames: [],
        },
      });
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function likeGame(like: boolean, gameId: number) {
  try {
    const session = await getSession();
    if (session) {
      const existing = await prisma.macvgLike
        .findUnique({
          where: { gameId_userId: { gameId, userId: session.user.id } },
        })
        .then((res) => res?.like);
      if (existing === like)
        await prisma.macvgLike.delete({
          where: { gameId_userId: { gameId, userId: session.user.id } },
        });
      else
        await prisma.macvgLike.upsert({
          where: { gameId_userId: { gameId, userId: session.user.id } },
          update: { like },
          create: { gameId, userId: session.user.id, like },
        });
      revalidatePath(`/game/${gameId}`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}
