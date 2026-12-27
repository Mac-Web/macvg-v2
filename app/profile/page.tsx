import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  FaCalendar,
  FaCamera,
  FaEnvelope,
  FaGlobe,
  FaLink,
  FaMapPin,
  FaUserCircle,
} from "react-icons/fa";
import Image from "next/image";
import Achievement from "./achievement";
import Edit from "./edit";
import { FaPerson } from "react-icons/fa6";
import Delete from "./delete";

const itemStyles =
  "flex items-center gap-x-3 text-zinc-700 dark:text-zinc-300 text-sm w-fit";
const sectionStyles =
  "border-2 border-zinc-700 rounded p-5 flex flex-col gap-y-3";

export const metadata: Metadata = {
  title: "My Profile | MacVG",
  description:
    "View, customize, and edit your public gamer profile on MacVG here to show off your favorite games, achievements, and other information to other gamers!",
};

async function Page() {
  const session = await getSession();
  if (!session) redirect("/");
  const profileData = session.user.macvgProfile;

  return (
    <>
      <div
        className={
          "w-full overflow-hidden bg-linear-to-b from-[#f8ba5d] dark:from-[#251600] to-zinc-200 dark:to-zinc-950 border-b-2 border-zinc-700 relative " +
          (profileData?.banner ? "h-60" : "h-35")
        }
      >
        {profileData?.banner && (
          <Image
            src={profileData.banner}
            alt="My banner"
            width={1000}
            height={1000}
          />
        )}
        {/* <div
          className="absolute bottom-3 right-5 md:right-20 lg:right-[calc(50%-550px)] rounded border-2 border-zinc-700 cursor-pointer bg-zinc-200 dark:bg-zinc-950 hover:bg-zinc-300 dark:hover:bg-zinc-900 transition-colors flex items-center px-3 py-1.5 gap-x-2 text-sm text-zinc-700 dark:text-zinc-300"
          title="Upload a custom banner for your profile!"
        >
          <FaCamera /> Upload
        </div> */}
        {/* TODO: implement this */}
      </div>
      <div className="px-5 md:px-20 lg:px-[calc(50%-550px)]">
        <div className="flex gap-x-10">
          <div className="-mt-13 z-10 bg-zinc-200 dark:bg-zinc-950 flex flex-col gap-y-5 p-5 border-2 border-zinc-700 shadow-md shadow-zinc-400 dark:shadow-zinc-900 w-70 rounded">
            {session.user.image ? (
              <Image
                src={session.user.image + "?v=10"}
                alt="Avatar"
                className="mx-auto rounded"
                width={800}
                height={800}
              />
            ) : (
              <FaUserCircle size={50} />
            )}
            <div>
              <h2 className="text-primary font-bold text-2xl mb-1">
                {session.user.name}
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
              href={`mailto:${session.user.email}`}
              className={itemStyles + " hover:underline"}
              title="Email"
            >
              <FaEnvelope size={15} /> {session.user.email}
            </a>
            <div
              title={session.user.createdAt.toISOString()}
              className={itemStyles}
            >
              <FaCalendar size={15} /> Joined{" "}
              {session.user.createdAt.toLocaleDateString()}
            </div>
            <div className="flex gap-x-3">
              <Edit existing={profileData || undefined} />
              <Delete />
            </div>
          </div>
          <div className="w-[calc(100%-320px)] flex flex-col gap-y-5 pt-8">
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
                {session.user.favoriteGames.length > 0 ? (
                  session.user.favoriteGames.map((f) => <div key={f}>{f}</div>)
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
                {session.user.macvgAchievements.length > 0 ? (
                  session.user.macvgAchievements.map((a) => (
                    <Achievement key={a.id} achievement={a} unlocked />
                  ))
                ) : (
                  <div className="pb-3 text-center text-zinc-700 dark:text-zinc-300">
                    No achievements to display yet, go play some games to earn
                    them!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
