import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import {
  FaCalendar,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaLink,
  FaMapPin,
} from "react-icons/fa";
import { FaPerson, FaTriangleExclamation } from "react-icons/fa6";
import { prisma } from "@/lib/prisma";
import Achievement from "@/components/profile/achievement";
import Edit from "@/components/profile/edit";
import Delete from "@/components/profile/delete";
import Upload from "@/components/profile/upload";
import Image from "next/image";
import Link from "next/link";
import Avatar from "@/components/profile/avatar";

const itemStyles =
  "flex items-center gap-x-3 text-zinc-700 dark:text-zinc-300 text-sm w-fit";
const sectionStyles =
  "border-2 border-zinc-700 rounded p-5 flex flex-col gap-y-3";

export const metadata: Metadata = {
  title: "My Profile | MacVG",
  description:
    "View, customize, and edit your public gamer profile on MacVG here to show off your favorite games, achievements, and other information to other gamers!",
};

async function Page({ params }: { params: Promise<{ username: string }> }) {
  const param = decodeURIComponent((await params).username);
  const self = param === "me";
  if (!self && !param.includes("@")) redirect(`/profile/@${param}`);
  const username = param.replace("@", "");
  const session = await getSession();
  if (!session && self) redirect("/");
  const profileData = self
    ? session!.user.macvgProfile
    : await prisma.macvgProfile.findUnique({
        where: { username },
        include: { user: true },
      });
  const user = self
    ? session!.user
    : await prisma.user.findUnique({
        where: { id: profileData?.userId },
        include: { macvgAchievements: true },
      });
  if ((!self && !profileData) || !user) notFound();

  return (
    <>
      <div
        className={
          "w-full overflow-hidden bg-linear-to-b from-[#f8ba5d] dark:from-[#251600] to-zinc-200 dark:to-zinc-950 border-b-2 border-zinc-700 relative flex justify-center items-center " +
          (profileData?.banner ? "h-60" : "h-35")
        }
      >
        {profileData?.banner && (
          <Image
            src={profileData.banner}
            alt="My banner"
            width={1500}
            height={1500}
            className="w-full"
          />
        )}
        {self && <Upload existing={profileData?.banner || undefined} />}
      </div>
      <div className="px-5 md:px-20 lg:px-[calc(50%-550px)]">
        <div className="flex gap-x-10">
          <div className="-mt-13 z-10 bg-zinc-200 dark:bg-zinc-950 flex flex-col gap-y-5 p-5 border-2 border-zinc-700 shadow-md shadow-zinc-400 dark:shadow-zinc-900 w-70 rounded">
            <Avatar
              existing={profileData?.avatar || user.image || undefined}
              self={self}
            />
            <div>
              <h2 className="text-primary font-bold text-2xl mb-1">
                {user.name}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 font-bold">
                @{profileData?.username || "guest"}
              </p>
            </div>
            {profileData && (
              <>
                {profileData.pronouns && (
                  <div className={itemStyles} title="Pronouns">
                    <FaPerson size={15} />
                    {profileData.pronouns}
                  </div>
                )}
                {profileData.location && (
                  <div className={itemStyles} title="Location">
                    <FaMapPin size={15} />
                    {profileData.location}
                  </div>
                )}
                {profileData.website && (
                  <a
                    href={profileData.website}
                    className={itemStyles + " hover:underline"}
                    target="_blank"
                    title="Website"
                  >
                    <FaGlobe size={15} />
                    {profileData.website
                      .replace("https://", "")
                      .replace("http://", "")}
                  </a>
                )}
                {profileData.socials.length > 0 &&
                  profileData.socials.map((s, i) => (
                    <a
                      key={i}
                      href={s}
                      className={itemStyles + " hover:underline"}
                      target="_blank"
                      title={`Link #${i + 1}`}
                    >
                      <FaLink size={15} />
                      {s.replace("https://", "").replace("http://", "")}
                    </a>
                  ))}
              </>
            )}
            <a
              href={`mailto:${user.email}`}
              className={itemStyles + " hover:underline"}
              title="Email"
            >
              <FaEnvelope size={15} /> {user.email}
            </a>
            <div title={user.createdAt.toISOString()} className={itemStyles}>
              <FaCalendar size={15} /> Joined{" "}
              {user.createdAt.toLocaleDateString()}
            </div>
            {self && profileData && (
              <Link
                href={`/profile/@${profileData.username}`}
                target="_blank"
                className={itemStyles + " hover:underline"}
              >
                <FaExternalLinkAlt size={15} />
                View public profile
              </Link>
            )}
            {self && (
              <div className="flex gap-x-3">
                <Edit existing={profileData || undefined} />
                <Delete />
              </div>
            )}
          </div>
          <div className="w-[calc(100%-320px)] flex flex-col gap-y-5 pt-8">
            {self && !profileData && (
              <div className="flex flex-col gap-y-2 p-5 bg-primary/30 rounded text-sm text-zinc-700 dark:text-zinc-300">
                <div className="flex items-center gap-x-3 text-sm">
                  <FaTriangleExclamation />
                  Your profile is not public.
                </div>
                Publish your profile by clicking on &quot;Edit&quot; and adding
                a custom username!
              </div>
            )}
            <div className={sectionStyles}>
              <p className="text-primary font-bold text-lg">About</p>
              <div className="text-zinc-700 dark:text-zinc-300">
                {profileData?.about || (
                  <div className="pb-3 text-center">No about added</div>
                )}
              </div>
            </div>
            <div className={sectionStyles}>
              <p className="text-primary font-bold text-lg">Favorite games</p>
              <div>
                {user.favoriteGames.length > 0 ? (
                  user.favoriteGames.map((f) => <div key={f}>{f}</div>)
                ) : (
                  <div className="pb-3 text-center text-zinc-700 dark:text-zinc-300">
                    No favorited games yet...
                  </div>
                )}
              </div>
            </div>
            <div className={sectionStyles}>
              <p className="text-primary font-bold text-lg">Achievements</p>
              <div>
                {user.macvgAchievements.length > 0 ? (
                  user.macvgAchievements.map((a) => (
                    <Achievement key={a.id} achievement={a} unlocked />
                  ))
                ) : (
                  <div className="pb-3 text-center text-zinc-700 dark:text-zinc-300">
                    {`No achievements to display yet${self ? ", go play some games to earn them!" : "..."}`}
                  </div>
                )}
              </div>
            </div>
            {/* TODO: add game comments and profile comments sections and setting to toggle on/off */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
