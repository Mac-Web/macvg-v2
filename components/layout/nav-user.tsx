"use client";

import type { MacvgProfile, User } from "@/generated/prisma/client";
import { useState, useEffect, useRef } from "react";
import { FaFlag, FaUser } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { AnimatePresence } from "framer-motion";
import { MdLogout, MdLightMode, MdDarkMode } from "react-icons/md";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { authClient } from "@/lib/auth-client";
import Report from "../modals/report";
import Image from "next/image";
import Link from "next/link";

const menuOptionStyles =
  "flex gap-x-3 items-center text-zinc-800 dark:text-zinc-100 py-2 px-3 hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer duration-300 rounded group";

type UserType = User & { macvgProfile: MacvgProfile | null };

function NavUser({ user }: { user: UserType }) {
  //TODO: pass in credentials pfp from navicon child server component that fetches pfp data from backend
  const [reporting, setReporting] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  async function signOut() {
    setTimeout(() => {
      window.location.reload();
    }, 500);
    await authClient.signOut();
  }

  useEffect(() => {
    const clickHandler = (e: Event) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", clickHandler);
    return () => {
      document.removeEventListener("click", clickHandler);
    };
  });

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.15 }}
        className="rounded-full cursor-pointer w-10 h-10 border-2 border-zinc-700 overflow-hidden"
        onClick={() => setMenuOpen(true)}
      >
        {user?.image ? (
          <Image
            src={
              user.macvgProfile?.avatar
                ? user.macvgProfile.avatar === "null"
                  ? "/icons/profile/user.svg"
                  : user.macvgProfile.avatar
                : user.image
            }
            alt="Avatar"
            title="Avatar"
            width={40}
            height={40}
          />
        ) : (
          <Image
            src="/icons/profile/user.svg"
            alt="Avatar"
            title="Avatar"
            width={40}
            height={40}
          />
        )}
      </motion.div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="origin-top-right absolute right-0 top-[120%] flex flex-col rounded-lg p-2 bg-zinc-100 dark:bg-zinc-900 w-35"
            ref={menuRef}
          >
            <div
              className={`${menuOptionStyles} font-bold hover:bg-zinc-100!  dark:hover:bg-zinc-900! cursor-default!`}
            >
              {user?.name}
            </div>
            <Link
              href="/profile/me"
              className={`${menuOptionStyles} group`}
              onClick={() => setMenuOpen(false)}
            >
              <FaUser
                size={20}
                className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
              />
              Profile
            </Link>
            <a
              href={`${process.env.NEXT_PUBLIC_AUTH_URL}/profile`}
              className={`${menuOptionStyles} group`}
              onClick={() => setMenuOpen(false)}
            >
              <FaGear
                size={20}
                className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
              />
              Account
            </a>
            <div
              className={menuOptionStyles}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? (
                <MdLightMode
                  size={20}
                  className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
                />
              ) : (
                <MdDarkMode
                  size={20}
                  className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
                />
              )}
              Theme
            </div>
            <div
              className={menuOptionStyles}
              onClick={() => setReporting(true)}
            >
              <FaFlag
                className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
                size={20}
              />
              Feedback
            </div>
            <div className={menuOptionStyles} onClick={signOut}>
              <MdLogout
                className="group-hover:scale-120 group-hover:-translate-y-1 duration-300"
                size={20}
              />
              Log out
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {reporting && (
          <Report type={6} close={() => setReporting(false)} user={user} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default NavUser;
