"use client";
import { useEffect } from "react";

export function CustomCursor() {
  useEffect(() => {
    /* Only on true pointer devices — exact match to original */
    if (!window.matchMedia("(hover: hover)").matches) return;

    const dot  = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mx=0,my=0,rx=0,ry=0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx+"px";
      dot.style.top  = my+"px";
    };
    document.addEventListener("mousemove", onMove);

    let rafId: number;
    const animRing = () => {
      rx += (mx-rx)*0.12;
      ry += (my-ry)*0.12;
      ring.style.left = rx+"px";
      ring.style.top  = ry+"px";
      rafId = requestAnimationFrame(animRing);
    };
    animRing();

    /* Hover targets — same selector as original */
    const targets = document.querySelectorAll(
      "a,button,.project-visual,.skill-item,.why-card,.testimonial-card,.contact-item"
    );
    targets.forEach(el => {
      el.addEventListener("mouseenter", () => { dot.dataset.hover="1"; ring.dataset.hover="1"; });
      el.addEventListener("mouseleave", () => { delete dot.dataset.hover; delete ring.dataset.hover; });
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Dot — exact size/colour from original */}
      <div id="cursor-dot" style={{
        position:"fixed", top:0, left:0, zIndex:9999,
        width:10, height:10, borderRadius:"50%",
        background:"#4f46e5", pointerEvents:"none",
        transform:"translate(-50%,-50%)",
        transition:"transform 0.15s ease, opacity 0.15s",
      }} />
      {/* Ring */}
      <div id="cursor-ring" style={{
        position:"fixed", top:0, left:0, zIndex:9998,
        width:36, height:36, borderRadius:"50%",
        border:"1px solid rgba(79,70,229,0.4)",
        pointerEvents:"none",
        transform:"translate(-50%,-50%)",
        transition:"transform 0.4s cubic-bezier(.22,1,.36,1),width 0.3s,height 0.3s,opacity 0.3s",
      }} />

      {/* Hover-state CSS — matches original .cursor.hovering / .cursor-ring.hovering */}
      <style>{`
        #cursor-dot[data-hover]  { transform:translate(-50%,-50%) scale(0.5)!important; opacity:0.6!important; }
        #cursor-ring[data-hover] { width:56px!important; height:56px!important; border-color:rgba(79,70,229,0.2)!important; }
      `}</style>
    </>
  );
}
