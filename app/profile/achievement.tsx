import type { MacvgAchievement as AchievementType } from "@/generated/prisma/client";
import Image from "next/image";

interface AchievementProps {
  achievement: AchievementType;
  unlocked?: boolean;
}

function Achievement({ achievement, unlocked }: AchievementProps) {
  return (
    <div>
      <Image
        src={achievement.icon}
        alt="Achievement icon"
        width={100}
        height={100}
      />
      <h2>{achievement.name}</h2>
      <p>{achievement.description}</p>
      {unlocked && (
        <div>
          Unlocked{" "}
          <span title={achievement.createdAt.toISOString()}>
            {achievement.createdAt.toLocaleDateString()}
          </span>
        </div>
      )}
    </div>
  );
}

export default Achievement;
