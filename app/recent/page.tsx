import type { Metadata } from "next";
import Hero from "@/components/layout/hero";
import Games from "./games";

export const metadata: Metadata = {
  title: "Recent Games | MacVG",
  description:
    "With the Recent tab, you can quickly access the games you've recently played, making it easy to jump right back and continue playing them without browsing through every game to find them!",
};

async function Page() {
  const games = await fetch(process.env.NEXT_PUBLIC_ROOT_URL + "/games.json");
  const gamesData = await games.json();

  return (
    <div className="px-5 md:px-20 lg:px-[calc(50%-550px)]">
      <Hero
        title="Recent Games"
        description="With the Recent tab, you can quickly access the games you've recently played, making it easy to jump right back and continue playing them without browsing through every game to find them!"
      />
      <Games games={gamesData.games} />
    </div>
  );
}

export default Page;
