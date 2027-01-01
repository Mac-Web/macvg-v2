import { FaFire } from "react-icons/fa";

function Streak({ streak }: { streak?: number }) {
  return (
    <div
      className="flex items-center gap-x-1"
      title={`${streak || 0}-day streak`}
    >
      <FaFire
        size={20}
        color={
          streak
            ? streak > 14
              ? "magenta"
              : streak > 4
                ? "red"
                : "orange"
            : undefined
        }
      />
      <span className="font-bold text-zinc-700 dark:text-zinc-300">
        {streak || 0}
      </span>
    </div>
  );
}

export default Streak;
