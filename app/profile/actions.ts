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
