"use client";

import type { MacvgProfile } from "@/generated/prisma/client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Profile from "@/components/modals/profile";
import Button from "@/components/ui/button";

function Edit({ existing }: { existing?: MacvgProfile }) {
  const [editing, setEditing] = useState<boolean>(false);

  return (
    <>
      <Button
        text="Edit"
        click={() => setEditing(true)}
        styles="text-base!"
        primary
      />
      <AnimatePresence>
        {editing && (
          <Profile existing={existing} close={() => setEditing(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default Edit;
