"use client";

type InputProps = {
  value: string;
  placeholder: string;
  onchange:
    | React.Dispatch<React.SetStateAction<string>>
    | ((v: string) => void);
  styles?: string;
  onblur?: () => void;
};

function Input({ value, placeholder, onchange, styles, onblur }: InputProps) {
  return (
    <input
      type="text"
      className={
        "bg-transparent outline-none border-none rounded text-black dark:text-white text-[18px] pl-5 pr-2 py-2.5 flex-1 " +
        styles
      }
      value={value}
      placeholder={placeholder}
      onChange={(e) => onchange(e.target.value)}
      onBlur={onblur}
    />
  );
}

export default Input;
