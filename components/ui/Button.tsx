"use client";
import { cn } from "@/lib/utils";

interface BtnProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { variant?: "primary"|"secondary"; size?: "sm"|"md"; }

export function Btn({ children, variant = "primary", size = "md", className, style, ...props }: BtnProps) {
  const base: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 8,
    fontFamily: "'DM Sans',system-ui,sans-serif",
    fontWeight: 500, textDecoration: "none", cursor: "pointer",
    transition: "all 0.25s cubic-bezier(.22,1,.36,1)",
    borderRadius: 12,
    fontSize: size === "md" ? 15 : 13,
    padding: size === "md" ? "12px 24px" : "9px 18px",
  };

  const primary: React.CSSProperties = { color: "white", background: "#0a0a0a", border: "none", boxShadow: "0 2px 12px rgba(0,0,0,0.15)" };
  const secondary: React.CSSProperties = { color: "#0a0a0a", background: "#fff", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" };

  const hoverPrimary = (e: React.MouseEvent<HTMLAnchorElement>) => { const el=e.currentTarget; el.style.background="#4f46e5"; el.style.transform="translateY(-2px)"; el.style.boxShadow="0 8px 24px rgba(79,70,229,0.35)"; };
  const leavePrimary = (e: React.MouseEvent<HTMLAnchorElement>) => { const el=e.currentTarget; el.style.background="#0a0a0a"; el.style.transform="translateY(0)"; el.style.boxShadow="0 2px 12px rgba(0,0,0,0.15)"; };
  const hoverSecondary = (e: React.MouseEvent<HTMLAnchorElement>) => { const el=e.currentTarget; el.style.borderColor="rgba(79,70,229,0.3)"; el.style.background="rgba(79,70,229,0.04)"; el.style.transform="translateY(-2px)"; el.style.boxShadow="0 4px 16px rgba(0,0,0,0.06)"; };
  const leaveSecondary = (e: React.MouseEvent<HTMLAnchorElement>) => { const el=e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.background="#fff"; el.style.transform="translateY(0)"; el.style.boxShadow="0 1px 3px rgba(0,0,0,0.06)"; };

  return (
    <a {...props}
      style={{ ...base, ...(variant==="primary" ? primary : secondary), ...style }}
      onMouseEnter={variant==="primary" ? hoverPrimary : hoverSecondary}
      onMouseLeave={variant==="primary" ? leavePrimary : leaveSecondary}
      className={cn(className)}
    >{children}</a>
  );
}
