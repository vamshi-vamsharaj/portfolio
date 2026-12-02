"use client";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio";
import { RESUME_PATH } from "@/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-2.5 bg-bg/85 backdrop-blur-xl border-b border-black/[0.07] shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
            : "py-4 bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-[1160px] mx-auto px-6 flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-text-1 no-underline group"
          >
            <span className="font-serif text-[23px] tracking-[-0.02em] leading-none">
              V<span className="text-accent">.</span>S
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-text-3 border-l border-black/[0.08] pl-2.5">
              AI &amp; Full-Stack
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[14px] font-normal text-text-2 hover:text-text-1 hover:bg-black/[0.04] px-3.5 py-1.5 rounded-lg transition-colors duration-150 block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={RESUME_PATH}
              download="Vamshi_Shyamala_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-2 hover:text-text-1 bg-surface border border-black/[0.08] hover:border-accent/30 px-3.5 py-2 rounded-[10px] transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <Download className="w-3.5 h-3.5 text-accent" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white bg-text-1 hover:bg-accent px-4 py-2 rounded-[10px] transition-all duration-200 shadow-[0_2px_8px_rgba(9,9,11,0.14)] hover:shadow-[0_6px_18px_rgba(79,70,229,0.28)] hover:-translate-y-px"
            >
              Let&apos;s Talk →
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-black/[0.08] bg-surface text-text-1 cursor-pointer"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-bg/96 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 px-6 md:hidden"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close navigation menu"
            className="absolute top-5 right-6 w-10 h-10 rounded-xl border border-black/[0.08] bg-surface flex items-center justify-center text-text-2 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="font-serif text-[32px] text-text-1 hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 w-full max-w-xs">
            <a
              href={RESUME_PATH}
              download="Vamshi_Shyamala_Resume.pdf"
              onClick={close}
              className="w-full inline-flex items-center justify-center gap-2 text-[14px] font-medium text-text-1 bg-surface border border-black/[0.08] px-5 py-3 rounded-xl"
            >
              <Download className="w-4 h-4 text-accent" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={close}
              className="w-full inline-flex items-center justify-center text-[14px] font-medium text-white bg-text-1 px-5 py-3 rounded-xl"
            >
              Let&apos;s Talk →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
