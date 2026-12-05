import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] uppercase",
        "text-accent bg-accent-soft px-3.5 py-1.5 rounded-full border border-accent/15",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-accent block shrink-0" />
      {children}
    </span>
  );
}
