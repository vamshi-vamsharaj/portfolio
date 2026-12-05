import { cn } from "@/lib/utils";

interface BtnProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
}

export function Btn({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: BtnProps) {
  const sizeClasses =
    size === "md" ? "text-[14px] px-5 py-2.5" : "text-[13px] px-4 py-2";

  const variantClasses =
    variant === "primary"
      ? "text-white bg-text-1 shadow-[0_2px_10px_rgba(9,9,11,0.14)] hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(79,70,229,0.28)]"
      : variant === "secondary"
        ? "text-text-1 bg-surface border border-black/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:border-accent/30 hover:bg-accent/[0.03] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)]"
        : "text-text-2 bg-transparent hover:text-text-1 hover:bg-black/[0.04]";

  return (
    <a
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-sans font-medium rounded-xl transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        sizeClasses,
        variantClasses,
        className
      )}
    >
      {children}
    </a>
  );
}
