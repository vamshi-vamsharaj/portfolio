"use client";
import { motion } from "framer-motion";
import { scaleUp, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ScaleIn({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={viewport}
      variants={{ hidden: scaleUp.hidden, visible: { ...scaleUp.visible, transition: { ...(scaleUp.visible as any).transition, delay } } }}
      className={cn(className)}>
      {children}
    </motion.div>
  );
}
