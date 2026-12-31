"use client";

import type { User } from "@/generated/prisma/client";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useState } from "react";
import { motion } from "framer-motion";
import { likeComment } from "@/app/game/[id]/actions";

type LikeCommentProps = {
  user?: User;
  likes: User[];
  id: string;
  gameId: number;
  profile?: boolean;
};

function LikeComment({ user, likes, id, gameId, profile }: LikeCommentProps) {
  const [liked, setLiked] = useState<boolean>(
    user?.name ? (likes.find((l) => l.id === user.id) ? true : false) : false,
  );
  const [likeCount, setLikeCount] = useState<number>(likes.length);

  function handleLike() {
    if (user?.name) {
      likeComment(id, gameId, !liked, profile);
      if (liked) {
        setLikeCount((prev) => prev - 1);
      } else {
        setLikeCount((prev) => prev + 1);
      }
      setLiked(!liked);
    } else {
      alert("Please sign in to MacVG first to like comments!");
    }
  }

  return (
    <div className="flex gap-x-2 items-center text-base">
      <motion.div
        whileHover={{ scale: 1.2, y: -2 }}
        whileTap={{ scale: 1.1, y: -1 }}
        onClick={handleLike}
      >
        {liked ? (
          <FaHeart
            size={18}
            className="cursor-pointer text-red-500"
            title="Unlike comment"
          />
        ) : (
          <FaRegHeart
            size={18}
            className="cursor-pointer"
            title="Like comment"
          />
        )}
      </motion.div>
      {likeCount}
    </div>
  );
}

export default LikeComment;
