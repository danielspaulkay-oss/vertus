import clsx from "clsx";

type BadgeVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "secondary";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
};

const variants = {
  primary: "bg-blue-100 text-blue-700",
  success: "bg-green-100 text-green-700",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-red-100 text-red-700",
  info: "bg-cyan-100 text-cyan-700",
  secondary: "bg-slate-100 text-slate-700",
};

export default function Badge({
  children,
  variant = "primary",
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold",
        variants[variant]
      )}
    >
      {children}
    </span>
  );
}