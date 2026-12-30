"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Button from "@/components/ui/button";
import Warning from "@/components/modals/warning";
import { deleteProfile } from "../../app/profile/actions";

function Delete() {
  const [deleting, setDeleting] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleDelete() {
    setLoading(true);
    await deleteProfile();
    setLoading(false);
    setDeleting(false);
  }

  return (
    <>
      <Button
        text="Delete"
        click={() => setDeleting(true)}
        styles="text-base!"
      />
      <AnimatePresence>
        {deleting && (
          <Warning
            title="Profile deletion warning"
            description="Are you sure you want to permanently delete your profile on MacVG? This will wipe your profile's data, but not your MacWeb account. To delete your account, visit https://macweb.app/profile. This action cannot be undone."
            confirm={handleDelete}
            close={() => setDeleting(false)}
            loading={loading}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default Delete;
