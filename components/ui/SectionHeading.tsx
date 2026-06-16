import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; sub?: string; }

export function SectionHeading({ children, className, sub }: Props) {
  return (
    <div>
      <h2 className={cn("font-serif text-[clamp(36px,5vw,56px)] font-normal leading-[1.15] text-text-1 mt-4", className)}>
        {children}
      </h2>
      {sub && <p className="text-[17px] text-text-3 leading-[1.7] max-w-[520px] mt-3">{sub}</p>}
    </div>
  );
}
