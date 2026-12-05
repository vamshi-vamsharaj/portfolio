import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  sub?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  children,
  className,
  sub,
  align = "left",
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : undefined}>
      <h2
        className={cn(
          "font-serif text-[clamp(36px,4.8vw,54px)] font-normal leading-[1.1] tracking-[-0.02em] text-text-1 mt-4",
          className
        )}
      >
        {children}
      </h2>
      {sub && (
        <p
          className={cn(
            "text-[16px] sm:text-[17px] text-text-3 leading-[1.7] max-w-[560px] mt-3.5",
            align === "center" && "mx-auto"
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
