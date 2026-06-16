import { cn } from "@/lib/utils";

export function StackBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("text-[12px] font-medium px-2.5 py-1 rounded-[6px] bg-bg border border-black/[0.07] text-text-2", className)}>
      {children}
    </span>
  );
}
