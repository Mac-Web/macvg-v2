"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "../ui/modal";
import Button from "../ui/button";
import Image from "next/image";
import { removeBanner } from "@/app/profile/actions";

interface UploadProps {
  title: string;
  close: () => void;
  kind: string;
  existing?: string;
}

function UploadModal({ title, close, kind, existing }: UploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [removing, setRemoving] = useState<boolean>(false);
  const router = useRouter();

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  }

  async function handleSave() {
    if (file) {
      setSaving(true);
      const res = await fetch(
        `/api/profile/upload?type=${file.type.split("/")[1]}&kind=${kind}`,
        {
          method: "POST",
          body: file,
        },
      );
      if (res.ok) {
        router.refresh();
        close();
        setSaving(false);
      }
    }
  }

  async function handleRemove() {
    setRemoving(true);
    if (existing) await removeBanner(kind);
    setFile(null);
    setRemoving(false);
  }

  return (
    <Modal close={close}>
      <label className="text-zinc-700 dark:text-zinc-300 text-center flex flex-col items-center rounded gap-y-5 border-2 border-zinc-700 border-dashed cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-900 p-5 transition-colors duration-300">
        {(existing !== "null" && existing) || file ? (
          <Image
            src={file ? URL.createObjectURL(file) : existing!}
            alt="Banner image"
            width={300}
            height={300}
            className="max-h-50 w-auto"
          />
        ) : (
          <h2 className="text-lg font-bold">{title}</h2>
        )}
        {file ? (
          <div className="flex flex-col gap-y-1 items-center">
            <div>{file.name} </div>
            <div>
              {file.size > 1000000
                ? `${Math.round(file.size / 10000) / 100} MB`
                : `${Math.round(file.size / 10) / 100} KB`}
            </div>
          </div>
        ) : (
          <div>
            Upload .png .jpg .webp image
            <br />
            (max 4.5 MB)
          </div>
        )}
        <input
          type="file"
          className="hidden"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={handleUpload}
        />
      </label>
      <div className="flex gap-x-3 justify-center">
        {file && (
          <Button
            text={saving ? "Saving..." : "Save"}
            click={handleSave}
            primary
          />
        )}
        {(existing || file) && (
          <Button
            text={removing ? "Removing..." : "Remove"}
            click={handleRemove}
          />
        )}
        <Button text="Cancel" click={close} />
      </div>
    </Modal>
  );
}

export default UploadModal;
