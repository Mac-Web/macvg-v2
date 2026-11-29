import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import CommentField from "./comment-field";
import Comment from "./comment";

const gameInfoSectionStyles =
  "bg-zinc-300 dark:bg-zinc-900 rounded py-4 px-7 text-zinc-700 dark:text-zinc-300 text-lg leading-7 flex flex-col gap-y-2";

async function Comments({ id }: { id: number }) {
  const session = await getSession();
  const comments = await prisma.gameComment.findMany({
    where: { gameId: id },
    include: { likes: true },
  });
  const gameData = { comments };

  return (
    <>
      <div className={gameInfoSectionStyles}>
        <h2 className="text-black dark:text-white font-bold text-xl">
          Create Comment
        </h2>
        <CommentField id={id} user={session?.user} />
      </div>
      <div className={gameInfoSectionStyles}>
        <h2 className="text-black dark:text-white font-bold text-xl">
          Comment{gameData.comments.length === 1 ? "" : "s"} (
          {gameData.comments.length})
        </h2>
        <div className="py-5 flex flex-col gap-y-3">
          {gameData.comments.length > 0 ? (
            gameData.comments.reverse().map((comment) => {
              return (
                <Comment
                  key={comment.id}
                  id={id}
                  comment={comment}
                  user={session?.user}
                />
              );
            })
          ) : (
            <div>No comments yet. Start the conversation!</div>
          )}
        </div>
      </div>
    </>
  );
}

export default Comments;
