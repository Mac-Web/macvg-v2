import { getSession } from "@/lib/auth";
import Hero from "@/components/layout/hero";
import Games from "./games";
import Update from "@/components/modals/update";

export default async function Home() {
  const session = await getSession();
  const favorites = session?.user.favoriteGames;

  return (
    <div className="px-5 md:px-20 lg:px-[calc(50%-550px)]">
      <Hero
        title="Welcome to MacVG!"
        description="Fun, redefined: hundreds of free online games. Endless fun. Infinite possibilities."
      />
      <Games favoriteData={favorites} user={session?.user} />
      {new Date().getTime() < 1799280000000 && <Update />}
    </div>
  );
}
