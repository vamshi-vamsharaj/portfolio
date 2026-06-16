import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; highlight?: boolean; className?: string; }

export function Chip({ children, highlight, className }: Props) {
  return (
    <span className={cn(
      "text-[11px] font-medium px-2.5 py-1 rounded-[6px] border",
      highlight
        ? "bg-accent-soft border-accent/20 text-accent"
        : "border-black/[0.07] text-text-2",
      className
    )}>{children}</span>
  );
}
