import type { Metadata } from "next";
import Hero from "@/components/layout/hero";
import Theme from "@/components/settings/theme";
import AboutBlank from "@/components/settings/about-blank";
import Cloak from "@/components/settings/cloak";
import Delete from "@/components/settings/delete";

export const metadata: Metadata = {
  title: "Settings | MacVG",
  description:
    "Here, you can set a fully customized theme for a more personalized gaming experience, select a cloaker to change and customize the game site's tab name, and open different websites using our about:blank embedder!",
};

async function Page() {
  return (
    <div>
      <Hero
        title="Settings"
        description="Here, you can set a fully customized theme for a more personalized gaming experience, select a cloaker to change and customize the game site's tab name, and open different websites using our about:blank embedder!"
      />
      <div className="flex flex-col gap-y-10 items-center">
        <div className="flex flex-col items-center gap-y-7 w-full">
          <h2 className="text-black dark:text-white text-2xl font-bold">
            Themes
          </h2>
          <Theme />
        </div>
        <Cloak />
        <AboutBlank />
        <Delete />
      </div>
    </div>
  );
}

export default Page;
