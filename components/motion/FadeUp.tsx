"use client";
import { motion } from "framer-motion";
import { fadeUp, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; delay?: number; }

export function FadeUp({ children, className, delay = 0 }: Props) {
  return (
    <motion.div
      initial="hidden" whileInView="visible" viewport={viewport}
      variants={{ hidden: fadeUp.hidden, visible: { ...fadeUp.visible, transition: { ...(fadeUp.visible as any).transition, delay } } }}
      className={cn(className)}
    >{children}</motion.div>
  );
}
