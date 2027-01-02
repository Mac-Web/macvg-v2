import { collectAll } from "@/app/profile/actions";
import type { MacvgAchievement } from "@/generated/prisma/client";
import { achievements as data } from "@/lib/achievements";
import Image from "next/image";

interface AchievementsProps {
  earned: MacvgAchievement[];
  self: boolean;
}

async function Achievements({ earned, self }: AchievementsProps) {
  const got: number[] = [];
  const achievements = earned.map((e) => {
    const { name, description } = data[
      e.type as "comments" | "likes" | "ratings" | "favorites" | "profile"
    ].find((a) => a.id === e.achievementId)!;
    got.push(e.achievementId);
    return {
      ...e,
      name,
      description,
    };
  });
  const locked = Object.values(data).reduce(
    (acc: { description: string }[], t) => {
      t.forEach((a) => {
        if (!got.includes(a.id)) {
          acc.push(a);
        }
      });
      return acc;
    },
    [],
  );
  if (self && locked.length === 1) await collectAll();

  //TODO: add option to sort/categorize achievements differently instead of by unlock date

  return (
    <div className="border-2 border-zinc-700 rounded p-5 flex flex-col gap-y-3">
      <p className="text-primary font-bold text-lg">
        Achievements ({earned.length})
      </p>
      <div className="flex gap-3 flex-wrap">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="bg-zinc-300 dark:bg-zinc-900 rounded p-5 flex flex-col gap-y-3 items-center text-center text-sm text-zinc-700 dark:text-zinc-300 w-43"
          >
            {/* <Image src="/" alt="Achievement icon" width={100} height={100} /> */}
            {/* TODO: add images for each achievement */}
            <h2 className="font-bold text-[16px] text-primary">{a.name}</h2>
            <p>{a.description}</p>
            <p className="text-xs" title={a.createdAt.toISOString()}>
              Unlocked {a.createdAt.toLocaleDateString()}
            </p>
          </div>
        ))}
        {self &&
          locked.map((a, i) => (
            <div
              key={i}
              className="bg-zinc-300 dark:bg-zinc-900 rounded p-5 flex flex-col gap-y-3 items-center text-center text-sm text-zinc-700 dark:text-zinc-300 w-43 brightness-80 dark:brightness-50 border-2 border-zinc-400 dark:border-zinc-700"
            >
              {/* <Image src="/" alt="Achievement icon" width={100} height={100} /> */}
              <h2 className="font-bold text-[16px] text-primary">???</h2>
              <p>{a.description}</p>
              <p className="text-xs">Not unlocked</p>
            </div>
          ))}
        {!self && achievements.length < 1 && (
          <div className="pb-3 text-center text-zinc-700 dark:text-zinc-300 w-full">
            No achievements to display yet...
          </div>
        )}
      </div>
    </div>
  );
}

export default Achievements;
