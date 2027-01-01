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
      if (session) {
        const count = (
          await prisma.gameComment.findMany({
            where: { userId: session.user.id },
          })
        ).length;
        if (count > 0) {
          await prisma.macvgAchievement.upsert({
            where: {
              achievementId_userId: {
                achievementId:
                  count > 99 ? 4 : count > 49 ? 3 : count > 9 ? 2 : 1,
                userId: session.user.id,
              },
            },
            update: {},
            create: {
              type: "comments",
              achievementId:
                count > 99 ? 4 : count > 49 ? 3 : count > 9 ? 2 : 1,
              userId: session.user.id,
            },
          });
        }
      }
    } else {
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
      const counts = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: {
          _count: {
            select: { likedComments: true, likedProfileComments: true },
          },
        },
      });
      const count = counts
        ? counts._count.likedComments + counts._count.likedProfileComments
        : 0;
      if (count > 4) {
        await prisma.macvgAchievement.upsert({
          where: {
            achievementId_userId: {
              achievementId:
                count > 249 ? 8 : count > 99 ? 7 : count > 24 ? 6 : 5,
              userId: session.user.id,
            },
          },
          update: {},
          create: {
            type: "likes",
            achievementId:
              count > 249 ? 8 : count > 99 ? 7 : count > 24 ? 6 : 5,
            userId: session.user.id,
          },
        });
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
      const user = await prisma.user.update({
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
      const count = user.favoriteGames.length;
      if (count > 4) {
        await prisma.macvgAchievement.upsert({
          where: {
            achievementId_userId: {
              achievementId:
                count > 99 ? 16 : count > 29 ? 15 : count > 14 ? 14 : 13,
              userId: session.user.id,
            },
          },
          update: {},
          create: {
            type: "favorites",
            achievementId:
              count > 99 ? 16 : count > 29 ? 15 : count > 14 ? 14 : 13,
            userId: session.user.id,
          },
        });
      }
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
      else {
        await prisma.macvgLike.upsert({
          where: { gameId_userId: { gameId, userId: session.user.id } },
          update: { like },
          create: { gameId, userId: session.user.id, like },
        });
        const count = (
          await prisma.macvgLike.findMany({
            where: { userId: session.user.id },
          })
        ).length;
        if (count > 0) {
          await prisma.macvgAchievement.upsert({
            where: {
              achievementId_userId: {
                achievementId:
                  count > 149 ? 12 : count > 49 ? 11 : count > 14 ? 10 : 9,
                userId: session.user.id,
              },
            },
            update: {},
            create: {
              type: "ratings",
              achievementId:
                count > 149 ? 12 : count > 49 ? 11 : count > 14 ? 10 : 9,
              userId: session.user.id,
            },
          });
        }
      }
      revalidatePath(`/game/${gameId}`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}
