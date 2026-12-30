"use client";

import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { AnimatePresence } from "framer-motion";
import UploadModal from "@/components/modals/upload";

function Upload({ existing }: { existing?: string }) {
  const [uploading, setUploading] = useState<boolean>(false);

  return (
    <AnimatePresence>
      <div
        className="absolute bottom-3 right-5 md:right-20 lg:right-[calc(50%-550px)] rounded border-2 border-zinc-700 cursor-pointer bg-zinc-200 dark:bg-zinc-950 hover:bg-zinc-300 dark:hover:bg-zinc-900 transition-colors flex items-center px-3 py-1.5 gap-x-2 text-sm text-zinc-700 dark:text-zinc-300"
        title="Upload a custom banner for your profile!"
        onClick={() => setUploading(true)}
        key="k"
      >
        <FaCamera /> Upload
      </div>
      {uploading && (
        <UploadModal
          title="Upload banner"
          close={() => setUploading(false)}
          kind="banner"
          existing={existing}
        />
      )}
    </AnimatePresence>
  );
}

export default Upload;
