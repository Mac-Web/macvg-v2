"use client";

import type { User } from "@/generated/prisma/client";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import Report from "../modals/report";
import Logo from "./logo";
import Image from "next/image";
import Link from "next/link";

const footerColumnStyles = "flex flex-col gap-y-2.5 flex-1";
const footerLinkStyles =
  "text-zinc-800 dark:text-zinc-100 hover:underline w-fit";
const footerColumnTitleStyles =
  "text-zinc-800 dark:text-zinc-100 mb-2.5 font-bold text-base";

function Footer({ user }: { user?: User }) {
  const [reporting, setReporting] = useState<boolean>(false);

  return (
    <footer className="border-t border-zinc-700 py-12 px-5 md:px-20 lg:px-[calc(50%-550px)]  flex flex-wrap md:flex-nowrap gap-y-15 justify-between items-start gap-x-15 mt-12 text-sm">
      <div className={footerColumnStyles}>
        <Link
          href="/"
          className="flex items-center gap-x-2 text-black dark:text-white text-lg duration-300 pr-5 py-2 font-bold
           hover:text-shadow-zinc-400 hover:text-shadow-sm"
        >
          <Logo /> MacVG
        </Link>
        <div className="text-zinc-800 dark:text-zinc-100">
          &copy; {new Date().getFullYear()}{" "}
          <a href="https://macweb.app" target="_blank" className="underline">
            MacWeb
          </a>
        </div>
        <div className="text-zinc-800 dark:text-zinc-100">
          All rights reserved
        </div>
        <div className="text-zinc-800 dark:text-zinc-100">
          Made with ❤️ by{" "}
          <a
            href="https://github.com/tonymac129/"
            target="_blank"
            className="underline"
          >
            Tony Macaroni
          </a>
        </div>
        <div className="text-zinc-800 dark:text-zinc-100">
          <a
            href="https://buymeacoffee.com/tonymac129"
            target="_blank"
            className="underline"
          >
            Buy me a coffee ☕
          </a>
        </div>
      </div>
      <div className={footerColumnStyles}>
        <h2 className={footerColumnTitleStyles}>Browse Tabs</h2>
        <Link href="/" className={footerLinkStyles}>
          Home
        </Link>
        <Link href="/new" className={footerLinkStyles}>
          New
        </Link>
        <Link href="/trending" className={footerLinkStyles}>
          Trending
        </Link>
        <Link href="/recent" className={footerLinkStyles}>
          Recent
        </Link>
        <Link href="/settings" className={footerLinkStyles}>
          Settings
        </Link>
      </div>
      <div className={footerColumnStyles}>
        <h2 className={footerColumnTitleStyles}>MacVG Information</h2>
        <a
          href="https://macweb.app/apps/macvg"
          className={footerLinkStyles}
          target="_blank"
        >
          About
        </a>
        <a
          href="https://macweb.app/apps/macvg/updates"
          className={footerLinkStyles}
          target="_blank"
        >
          Updates
        </a>
        <div
          onClick={() => setReporting(true)}
          className={footerLinkStyles + " cursor-pointer"}
        >
          Feedback
        </div>
      </div>
      <div className={footerColumnStyles}>
        <h2 className={footerColumnTitleStyles}>MacWeb Apps</h2>
        <a
          href="https://macweb.app"
          className={footerLinkStyles}
          target="_blank"
        >
          MacWeb
        </a>
        <a
          href="https://maclearn.macweb.app"
          className={footerLinkStyles}
          target="_blank"
        >
          MacLearn
        </a>
        <a
          href="https://macideas.macweb.app"
          className={footerLinkStyles}
          target="_blank"
        >
          MacIdeas
        </a>
        <a
          href="https://macforms.macweb.app"
          className={footerLinkStyles}
          target="_blank"
        >
          MacForms
        </a>
      </div>
      <div className={footerColumnStyles}>
        <h2 className={footerColumnTitleStyles}>Social</h2>
        <div className="flex flex-wrap gap-5 items-center">
          <a href="mailto:hello@macweb.app" target="_blank" title="Email us">
            <Image
              src="/icons/social/email.svg"
              alt="Email icon"
              width={25}
              height={25}
              className="invert dark:invert-0"
            />
          </a>
          <a
            href="https://www.youtube.com/@MacWebApp"
            target="_blank"
            title="YouTube"
          >
            <Image
              src="/icons/social/youtube.svg"
              alt="YouTube icon"
              width={25}
              height={25}
              className="invert dark:invert-0"
            />
          </a>
          <a
            href="https://github.com/Mac-Web/macvg-next"
            target="_blank"
            title="Source code"
          >
            <Image
              src="/icons/social/github.svg"
              alt="GitHub icon"
              width={25}
              height={25}
              className="invert dark:invert-0"
            />
          </a>
          <a
            href="https://discord.gg/UT7g2S2cBP"
            target="_blank"
            title="Join our server!"
          >
            <Image
              src="/icons/social/discord.svg"
              alt="Discord icon"
              width={25}
              height={25}
              className="invert dark:invert-0"
            />
          </a>
        </div>
      </div>
      <AnimatePresence>
        {reporting && (
          <Report type={6} user={user} close={() => setReporting(false)} />
        )}
      </AnimatePresence>
    </footer>
  );
}

export default Footer;
