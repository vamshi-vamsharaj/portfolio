"use client";
import { useEffect } from "react";

export function useCursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const dot  = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0, id: number;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; dot.style.left = `${mx}px`; dot.style.top = `${my}px`; };
    const loop = () => { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = `${rx}px`; ring.style.top = `${ry}px`; id = requestAnimationFrame(loop); };
    document.addEventListener("mousemove", move);
    loop();

    const hov = document.querySelectorAll("a,button,[data-hover]");
    hov.forEach(el => {
      el.addEventListener("mouseenter", () => { dot.dataset.hover = "1"; ring.dataset.hover = "1"; });
      el.addEventListener("mouseleave", () => { delete dot.dataset.hover;  delete ring.dataset.hover; });
    });
    return () => { document.removeEventListener("mousemove", move); cancelAnimationFrame(id); };
  }, []);
}
