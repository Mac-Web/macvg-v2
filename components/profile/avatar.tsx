"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import UploadModal from "@/components/modals/upload";
import Image from "next/image";

interface AvatarProps {
  existing?: string;
  self: boolean;
}

function Avatar({ existing, self }: AvatarProps) {
  const [uploading, setUploading] = useState<boolean>(false);

  return (
    <AnimatePresence>
      <div
        key="k"
        onClick={() => setUploading(self)}
        className={`w-60 mx-auto h-60 ${self && "cursor-pointer"}`}
        title={self ? "Edit avatar" : undefined}
      >
        <Image
          src={
            existing !== "null" && existing
              ? existing
              : "/icons/profile/user.svg"
          }
          alt="Avatar"
          className="rounded h-full"
          width={800}
          height={800}
        />
      </div>
      {uploading && (
        <UploadModal
          title={`Upload avatar`}
          close={() => setUploading(false)}
          kind="avatar"
          existing={existing}
        />
      )}
    </AnimatePresence>
  );
}

export default Avatar;
