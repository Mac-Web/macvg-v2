"use client";

import type {
  GameComment,
  ProfileComment,
  User,
} from "@/generated/prisma/client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEllipsisV } from "react-icons/fa";
import { deleteComment, editComment } from "@/app/game/[id]/actions";
import { useRouter } from "next/navigation";
import LikeComment from "./like-comment";
import Warning from "../modals/warning";
import Report from "../modals/report";
import Input from "../ui/input";
import Link from "next/link";

const optionStyles =
  "hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded px-3 py-1 cursor-pointer text-sm transition-colors";

type CommentType = (GameComment | ProfileComment) & { likes: User[] };

interface CommentProps {
  id: number;
  comment: CommentType;
  user?: User;
  link?: boolean;
  profile?: boolean;
}

function Comment({ id, comment, user, link, profile }: CommentProps) {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [reporting, setReporting] = useState<boolean>(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  async function handleEdit() {
    if (
      editing &&
      comment.content !== editing.trim() &&
      editing.trim().length > 0
    ) {
      setEditing(null);
      await editComment(comment.id, editing.trim(), profile);
    }
  }

  function timestamp(timeData: Date) {
    const diff = Math.floor(
      (new Date().getTime() - timeData.getTime()) / 86400000,
    );
    const sliced = timeData.toLocaleTimeString().split(":");
    const time = `${sliced[0]}:${sliced[1]} ${sliced[2].slice(sliced[2].length - 3)}`;
    return diff < 2 && timeData.getDay() === new Date().getDay()
      ? "Today at " + time
      : diff === 1 && (timeData.getDay() + 1) % 7 === new Date().getDay()
        ? "Yesterday at " + time
        : diff > 7
          ? timeData.toLocaleDateString()
          : diff + ` days ago`;
  }

  useEffect(() => {
    const clickHandler = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", clickHandler);
    return () => {
      document.removeEventListener("click", clickHandler);
    };
  }, []);

  return (
    <div
      key={comment.id}
      className={`bg-zinc-200 dark:bg-zinc-800 rounded py-4 px-6 flex flex-col gap-y-2 relative ${link && "cursor-pointer"}`}
      onClick={() => link && router.push(`/game/${id}#${comment.id}`)}
      id={comment.id}
    >
      <div className="flex gap-x-3 items-center text-sm">
        <Link
          href={`/profile/$${comment.userId}`}
          className="text-black dark:text-white font-bold text-base"
        >
          {comment.name}
        </Link>
        •
        <span title={comment.createdAt.toISOString()}>
          {timestamp(comment.createdAt)}
        </span>
        {comment.updatedAt.getTime() - comment.createdAt.getTime() > 0 && (
          <>
            •
            <span title={comment.updatedAt.toISOString()}>
              Edited {timestamp(comment.updatedAt)}
            </span>
          </>
        )}
      </div>
      {editing !== null ? (
        <Input
          value={editing}
          onchange={setEditing}
          placeholder="Your comment"
          onblur={handleEdit}
          styles="bg-zinc-300 dark:bg-zinc-900"
        />
      ) : (
        <div className="text-black dark:text-white my-2">{comment.content}</div>
      )}
      <LikeComment
        user={user}
        likes={comment.likes}
        id={comment.id.toString()}
        gameId={id}
        profile={profile}
      />
      <div className="absolute right-3 top-3" ref={menuRef}>
        <div className="flex flex-col gap-y-1 items-end">
          <FaEllipsisV
            onClick={() => setMenuOpen(!menuOpen)}
            size={33}
            className="rounded-full p-2 cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-900 transition-colors!"
          />
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-25 bg-zinc-300/70 dark:bg-zinc-950/70 flex flex-col gap-y-1 p-2 rounded backdrop-blur-sm z-10"
              >
                <div
                  onClick={() => setReporting(true)}
                  className={optionStyles}
                >
                  Report
                </div>
                {user?.id === comment.userId && (
                  <>
                    <div
                      onClick={() => setEditing(comment.content)}
                      className={optionStyles}
                    >
                      Edit
                    </div>
                    <div
                      onClick={() => setDeleting(true)}
                      className={optionStyles + " text-red-500"}
                    >
                      Delete
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>
        {reporting && (
          <Report
            type={3}
            context={{
              commentId: profile ? undefined : comment.id,
              profileCommentId: profile ? comment.id : undefined,
            }}
            close={() => setReporting(false)}
            user={user}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {deleting && (
          <Warning
            title="Delete comment"
            description="Are you sure you want to delete your comment on this game? This action cannot be undone."
            confirm={() => deleteComment(comment.id, profile)}
            close={() => setDeleting(false)}
          />
        )}
      </AnimatePresence>
    </div>
    // TODO: add nested comments
  );
}

export default Comment;
