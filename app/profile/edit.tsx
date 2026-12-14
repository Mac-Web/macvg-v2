"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Profile from "@/components/modals/profile";
import Button from "@/components/ui/button";

function Edit() {
  const [editing, setEditing] = useState<boolean>(false);

  return (
    <>
      <Button text="Edit" click={() => setEditing(true)} primary />
      <AnimatePresence>
        {editing && <Profile close={() => setEditing(false)} />}
      </AnimatePresence>
    </>
  );
}

export default Edit;
