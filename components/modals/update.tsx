"use client";

import { AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Modal from "../ui/modal";
import Button from "../ui/button";

function Update() {
  const [open, setOpen] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("macvg-update")
        ? JSON.parse(localStorage.getItem("macvg-update")!)
        : true;
    } else {
      return true;
    }
  });
  const router = useRouter();

  useEffect(() => {
    if (!open) localStorage.setItem("macvg-update", "false");
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <Modal close={() => setOpen(false)}>
          <h2 className="text-black dark:text-white text-2xl text-center font-bold py-1.5">
            🎉 MacVG 2027 Update
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300">
            Today, a bunch of the new features we&apos;ve been developing have
            been officially released, including <b>Profiles</b>,{" "}
            <b>Achievements</b>, <b>Comments</b>, and more!
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            We have a lot of exciting stuff planned for 2027, so please feel
            free to give us feedback (&quot;Feedback&quot; in the top right
            menu) as we keep expanding MacVG into a complete gaming platform.
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            That&apos;s it, happy new year, everyone 🎆!
          </p>
          <p className="text-sm italic text-zinc-700 dark:text-zinc-300">
            Note: a lot of these features require an account, so make sure you
            are signed in to enjoy the full MacVG experience!
          </p>
          <div className="flex justify-center py-1.5">
            <Button
              click={() => router.push("/profile")}
              text="Go to my Profile"
              primary
            />
          </div>
          <div
            className="text-xs text-zinc-700 dark:text-zinc-300 hover:underline w-fit mx-auto cursor-pointer"
            onClick={() => setOpen(false)}
          >
            Dismiss
          </div>
        </Modal>
      )}
    </AnimatePresence>
  );
}

export default Update;
