"use client";

import type { User } from "@/generated/prisma/client";
import { useState } from "react";
import { createComment } from "@/app/game/[id]/actions";
import Button from "../ui/button";

type CommentFieldProps = {
  id: number;
  user?: User;
  profile?: string;
};

function CommentField({ id, user, profile }: CommentFieldProps) {
  const [name, setName] = useState<string>(user?.name || "");
  const [warning, setWarning] = useState<"" | "name" | "comment">("");
  const [content, setContent] = useState<string>("");

  async function handleComment() {
    if (content.trim().length > 0 && name.trim().length > 0) {
      //TODO: show validation warning and stuff on frontend
      await createComment(content, name, profile || id);
      setContent("");
      setWarning("");
    } else if (content.trim().length > 0) {
      setWarning("name");
    } else {
      setWarning("comment");
    }
  }

  return (
    <div className={`flex flex-col gap-y-3 ${user?.name ? "py-0" : "py-5"}`}>
      {user?.name ? (
        <div className="self-start text-sm">Commenting as {user.name}</div>
      ) : (
        <input
          type="text"
          className="rounded bg-zinc-200 dark:bg-zinc-800 w-full outline-none py-2 px-4"
          placeholder="What's your name?"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      )}
      <textarea
        className="rounded bg-zinc-200 dark:bg-zinc-800 w-full outline-none py-2 px-4 resize-none h-30"
        placeholder={
          profile
            ? "Leave a message for the user!"
            : "Your thoughts about this game"
        }
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>
      {(warning === "name" || warning === "comment") && (
        <div className="text-red-500 text-sm">
          {warning === "name"
            ? "Please put a name before you comment!"
            : "Enter a comment first..."}
        </div>
      )}
      <Button text="Post" click={handleComment} primary />
    </div>
  );
}

export default CommentField;
