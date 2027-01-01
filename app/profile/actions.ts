"use server";

import type {
  MacvgProfile,
  ProfileComment,
  User,
} from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export type ProfileData = MacvgProfile & {
  user?: User;
  profileComments?: ProfileComment[];
};

export async function saveProfile(prev: ProfileData) {
  try {
    const session = await getSession();
    if (session) {
      const { user, profileComments, ...data } = prev;
      const parsed =
        data.socials.length > 0
          ? data.socials.map((s) => (s.includes("://") ? s : "https://" + s))
          : [];
      await prisma.macvgProfile.upsert({
        where: { userId: session.user.id },
        create: {
          ...data,
          username:
            data.username && data.username.trim().length > 0
              ? data.username?.trim()
              : null,
          website: data.website
            ? data.website.includes("://")
              ? data.website
              : "https://" + data.website
            : undefined,
          socials: parsed,
          userId: session.user.id,
          id: undefined,
        },
        update: {
          ...data,
          username:
            data.username && data.username.trim().length > 0
              ? data.username?.trim()
              : null,
          website: data.website
            ? data.website.includes("://")
              ? data.website
              : "https://" + data.website
            : null,
          socials: parsed,
          userId: undefined,
          id: undefined,
        },
      });
      const published = data.username && data.username.trim().length > 0;
      const about = data.about && data.about.trim().length > 0;
      if (published) {
        await prisma.macvgAchievement.upsert({
          where: {
            achievementId_userId: {
              achievementId: 17,
              userId: session.user.id,
            },
          },
          update: {},
          create: {
            type: "profile",
            achievementId: 17,
            userId: session.user.id,
          },
        });
      }
      if (about) {
        await prisma.macvgAchievement.upsert({
          where: {
            achievementId_userId: {
              achievementId: 20,
              userId: session.user.id,
            },
          },
          update: {},
          create: {
            type: "profile",
            achievementId: 20,
            userId: session.user.id,
          },
        });
      }
      if (
        published &&
        about &&
        data.pronouns &&
        data.location &&
        data.website &&
        data.socials.length > 0
      ) {
        await prisma.macvgAchievement.upsert({
          where: {
            achievementId_userId: {
              achievementId: 21,
              userId: session.user.id,
            },
          },
          update: {},
          create: {
            type: "profile",
            achievementId: 21,
            userId: session.user.id,
          },
        });
      }
      revalidatePath(`/profile`);
    }
  } catch (err) {
    console.error("Error: " + err);
    return { failed: true };
  }
}

export async function deleteProfile() {
  try {
    const session = await getSession();
    if (session) {
      await prisma.macvgProfile.delete({
        where: { userId: session.user.id },
      });
      revalidatePath(`/profile`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function removeBanner(kind: string) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.macvgProfile.update({
        where: { userId: session.user.id },
        data: {
          banner: kind === "banner" ? null : undefined,
          avatar: kind === "avatar" ? "null" : undefined,
        },
      });
      revalidatePath(`/profile`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function increaseStreak(last: string, init?: boolean) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.macvgProfile.upsert({
        where: { userId: session.user.id },
        create: { userId: session.user.id, last },
        update: init ? {} : { last, streak: { increment: 1 } },
      });
      revalidatePath(`/profile`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}

export async function resetStreak(last: string) {
  try {
    const session = await getSession();
    if (session) {
      await prisma.macvgProfile.update({
        where: { userId: session.user.id },
        data: { last, streak: 0 },
      });
      revalidatePath(`/profile`);
    }
  } catch (err) {
    console.error("Error: " + err);
  }
}
