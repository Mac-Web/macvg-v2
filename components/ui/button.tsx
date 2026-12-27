"use client";

type ButtonProps = {
  text: string;
  click: () => void;
  primary?: boolean;
  styles?: string;
};

function Button({ text, click, primary, styles }: ButtonProps) {
  return (
    <button
      className={`${primary ? "bg-primary border-primary hover:bg-primary-hover hover:border-primary-hover" : "border-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-900"} border-2 duration-300 font-bold w-fit cursor-pointer rounded text-black dark:text-white py-1.5 px-4 text-lg ${styles}`}
      onClick={() => click()}
    >
      {text}
    </button>
  );
}

export default Button;
