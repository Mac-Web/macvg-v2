"use client";

import Modal from "../ui/modal";
import Button from "../ui/button";

function Profile({ close }: { close: () => void }) {
  async function handleSave() {
    console.log("Save");
    //TODO: finish this
    close();
  }

  return (
    <Modal close={close}>
      <h2 className="text-black dark:text-white text-2xl text-center font-bold">
        Edit profile
      </h2>
      <div className="flex gap-x-3">
        <Button text="Save" click={handleSave} primary />
        <Button text="Cancel" click={close} />
      </div>
    </Modal>
  );
}

export default Profile;
