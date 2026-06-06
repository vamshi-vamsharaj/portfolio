"use client";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const close = () => setMobileOpen(false);

  return (
    <>
      {/* ─── Navbar — exact match to original ─── */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? "10px 0" : "16px 0",
          background: scrolled ? "rgba(250,250,250,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.07)" : "none",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.05)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <a href="#" style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, color: "#0a0a0a", textDecoration: "none", letterSpacing: "-0.02em" }}>
            V<span style={{ color: "#4f46e5" }}>.</span>S
          </a>

          {/* Desktop nav links */}
          <ul style={{ display: "flex", alignItems: "center", gap: 4, listStyle: "none", margin: 0, padding: 0 }} className="hidden md:flex">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} className="nav-link"
                  style={{ fontSize: 14, fontWeight: 400, color: "#3a3a3c", textDecoration: "none", padding: "6px 14px", borderRadius: 8, transition: "all 0.2s", display: "block" }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.color = "#0a0a0a"; (e.target as HTMLElement).style.background = "rgba(0,0,0,0.04)"; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.color = "#3a3a3c"; (e.target as HTMLElement).style.background = "transparent"; }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="#contact"
            className="hidden md:inline-flex"
            style={{ fontSize: 14, fontWeight: 500, color: "white", background: "#0a0a0a", padding: "8px 20px", borderRadius: 10, textDecoration: "none", transition: "all 0.25s", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.background = "#4f46e5"; el.style.boxShadow = "0 4px 16px rgba(79,70,229,0.35)"; el.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.background = "#0a0a0a"; el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)"; el.style.transform = "translateY(0)"; }}
          >
            Let&apos;s Talk →
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer", padding: 6, background: "none", border: "none" }}
          >
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
          </button>
          <button
            className="flex flex-col md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{ flexDirection: "column", gap: 5, cursor: "pointer", padding: 6, background: "none", border: "none" }}
          >
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
            <span style={{ width: 22, height: 2, background: "#0a0a0a", borderRadius: 2, display: "block" }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(250,250,250,0.97)", backdropFilter: "blur(20px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
          <button onClick={close} style={{ position: "absolute", top: 24, right: 24, width: 40, height: 40, borderRadius: 10, border: "1px solid rgba(0,0,0,0.07)", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#3a3a3c" }}>✕</button>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={close}
              style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, color: "#0a0a0a", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = "#4f46e5"}
              onMouseLeave={e => (e.target as HTMLElement).style.color = "#0a0a0a"}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
