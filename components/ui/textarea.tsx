"use client";

interface TextareaProps {
  placeholder: string;
  value: string;
  setValue: (v: string) => void;
  styles?: string;
}

function Textarea({ placeholder, value, setValue, styles }: TextareaProps) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={`bg-zinc-300 dark:bg-zinc-900 rounded px-4 py-2 min-h-30 text-lg outline-none resize-none ${styles}`}
    ></textarea>
  );
}

export default Textarea;
