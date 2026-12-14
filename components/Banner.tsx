"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "banner-dismissed";

export default function Banner() {
  const [dismissed, setDismissed] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(STORAGE_KEY) === "true");
    } catch {
      setDismissed(false);
    }
  }, []);

  const handleClose = () => {
    setDismissed(true);
    localStorage.setItem(STORAGE_KEY, "true");
  };

  if (dismissed !== false) return null;

  return (
    <div
      onClick={handleClose}
      className="w-200 flex flex-col gap-y-3 max-w-full cursor-pointer rounded-md bg-yellow-200 px-4 py-2 text-left text text-yellow-950 hover:bg-yellow-300 dark:bg-yellow-900 dark:text-yellow-100 dark:hover:bg-yellow-800 mb-10 transition-all! duration-300"
    >
      <div>Hi MacVG users,</div>
      <div>
        We apologize for the recent service disruption, everything should be
        back to normal now. We&apos;re working on some exciting major updates
        that will roll out in 2027, so please stay tuned for that, and be sure
        to share this site with other people as well!
      </div>
      <div className="text-xs">Click to dismiss</div>
    </div>
  );
}
