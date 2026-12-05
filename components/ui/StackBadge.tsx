import { cn } from "@/lib/utils";

export function StackBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[11.5px] font-normal px-2.5 py-1 rounded-md bg-bg2/80 border border-black/[0.07] text-text-2",
        className
      )}
    >
      {children}
    </span>
  );
}
