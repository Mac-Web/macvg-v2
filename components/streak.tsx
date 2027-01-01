"use client";

import { increaseStreak, resetStreak } from "@/app/profile/actions";
import type { User } from "@/generated/prisma/client";
import { useEffect } from "react";

interface StreakType {
  last: string;
  streak: number;
}

const dayOf = (d: Date) => new Intl.DateTimeFormat("en-CA").format(d);

function Streak({ user }: { user?: User }) {
  useEffect(() => {
    async function calcStreak() {
      const today = dayOf(new Date());
      const current: StreakType = (user
        ? await fetch("/api/profile/streak").then((res) => res.json())
        : JSON.parse(localStorage.getItem("macvg-streak")!)) || {
        last: today,
        streak: 0,
      };
      const diff =
        (new Date(today).getTime() - new Date(current.last).getTime()) /
        (1000 * 3600 * 24);
      if (diff >= 1) {
        if (user) {
          if (diff === 1) await increaseStreak(today);
          else await resetStreak(today);
        } else {
          localStorage.setItem(
            "macvg-streak",
            JSON.stringify({
              last: today,
              streak: diff === 1 ? current.streak + 1 : 0,
            }),
          );
        }
      } else {
        if (user) await increaseStreak(today, true);
        else localStorage.setItem("macvg-streak", JSON.stringify(current));
      }
    }
    calcStreak();
  }, []);

  return null;
}

export default Streak;
