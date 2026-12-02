"use client";
import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, [data-cursor-hover]";

export function CustomCursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        INTERACTIVE_SELECTOR
      );
      if (target) {
        dot.dataset.hover = "1";
        ring.dataset.hover = "1";
      } else {
        delete dot.dataset.hover;
        delete ring.dataset.hover;
      }
    };

    const animRing = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      rafId = requestAnimationFrame(animRing);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    rafId = requestAnimationFrame(animRing);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        id="cursor-dot"
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 z-[9999] w-2.5 h-2.5 rounded-full bg-accent pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[transform,opacity] duration-150"
      />
      <div
        id="cursor-ring"
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 z-[9998] w-9 h-9 rounded-full border border-accent/40 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,opacity] duration-300"
      />
    </>
  );
}
