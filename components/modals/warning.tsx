"use client";

import Modal from "../ui/modal";
import Button from "../ui/button";

interface WarningProps {
  title: string;
  description: string;
  confirm: () => void;
  close: () => void;
  loading?: boolean;
}

function Warning({
  title,
  description,
  confirm,
  close,
  loading,
}: WarningProps) {
  return (
    <Modal close={close}>
      <h2 className="text-black dark:text-white text-2xl text-center font-bold">
        {title}
      </h2>
      <p>{description}</p>
      <div className="flex gap-x-3">
        <Button
          text={loading ? "Loading..." : "Confirm"}
          click={confirm}
          primary
        />
        <Button text="Cancel" click={close} />
      </div>
    </Modal>
  );
}

export default Warning;
