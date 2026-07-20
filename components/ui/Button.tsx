import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "outline";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-blue-600 text-white hover:bg-blue-700":
            variant === "primary",

          "bg-slate-700 text-white hover:bg-slate-800":
            variant === "secondary",

          "bg-green-600 text-white hover:bg-green-700":
            variant === "success",

          "bg-red-600 text-white hover:bg-red-700":
            variant === "danger",

          "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100":
            variant === "outline",

          "w-full": fullWidth,
        },
        className
      )}
    >
      {children}
    </button>
  );
}