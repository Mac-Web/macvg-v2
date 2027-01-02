"use client";

import type { User } from "@/generated/prisma/client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import NavSearch from "./nav-search";
import Logo from "./logo";
import Link from "next/link";
import Streak from "../profile/streak";

const navLinkStyles =
  "text-zinc-800 dark:text-zinc-300 transition-colors p-2.5 hover:text-primary";

function cloak(cloaker?: object) {
  const savedCloaker = localStorage.getItem("macvg-cloaker");
  if (savedCloaker) {
    const { name, icon } = cloaker || JSON.parse(savedCloaker);
    setTimeout(() => {
      document.title = name;
      if (icon) {
        (document.querySelector('[rel="icon"]')! as HTMLLinkElement).href =
          icon;
      }
    }, 100);
  }
}

interface NavProps {
  children: React.ReactNode;
  user?: User;
}

function Nav({ children, user }: NavProps) {
  const [streak, setStreak] = useState<number>(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("macvg-streak")!)?.streak || 0;
    } else {
      return 0;
    }
  });
  const pathname = usePathname();

  useEffect(() => {
    async function getStreak() {
      const res = await fetch("/api/profile/streak").then((res) => res.json());
      if (res.streak && res.streak > 0) setStreak(res.streak);
    }
    getStreak();
    const savedTheme = localStorage.getItem("macvg-themes");
    if (savedTheme) {
      const { primary, primaryHover, secondary } = JSON.parse(savedTheme);
      document.documentElement.style.setProperty("--primary", primary);
      document.documentElement.style.setProperty(
        "--primary-hover",
        primaryHover,
      );
      document.documentElement.style.setProperty("--secondary", secondary);
    }
    const cloakerListener = (e: any) => {
      cloak(e.detail?.cloaker);
    };
    window.addEventListener("cloaker-change", cloakerListener);
    return () => {
      window.removeEventListener("cloaker-change", cloakerListener);
    };
  }, []);

  useEffect(() => {
    cloak();
  }, [pathname]);

  return (
    <nav
      className="flex items-center justify-between gap-x-2 border-b border-zinc-700 px-5 md:px-20 lg:px-[calc(50%-550px)] h-17 z-50 
    sticky top-0 bg-zinc-200 dark:bg-zinc-950"
    >
      <Link
        href="/"
        className="flex items-center gap-x-2 text-black dark:text-white text-lg duration-300 pr-5 py-2 font-bold
       hover:text-shadow-zinc-400 hover:text-shadow-sm"
        scroll={true}
      >
        <Logo /> MacVG
      </Link>
      <NavSearch user={user} />
      <div className="flex gap-x-3 items-center">
        <div className="md:flex items-center gap-x-3 hidden">
          <Link href="/new" className={navLinkStyles}>
            New
          </Link>
          <Link href="/trending" className={navLinkStyles}>
            Trending
          </Link>
          <Link href="/recent" className={navLinkStyles}>
            Recent
          </Link>
          <Link href="/settings" className={navLinkStyles}>
            Settings
          </Link>
          <div className="px-2.5">
            <Streak streak={streak} />
          </div>
        </div>
        {children}
      </div>
    </nav>
  );
}

export default Nav;
