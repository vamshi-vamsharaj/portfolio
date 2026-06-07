"use client";
import { motion } from "framer-motion";
import { staggerChildren, fadeUp, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; stagger?: number; delay?: number; itemClassName?: string; }

export function Stagger({ children, className, stagger = 0.1, delay = 0 }: Props) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={viewport}
      variants={staggerChildren(stagger, delay)} className={cn(className)}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div variants={fadeUp} className={cn(className)}>{children}</motion.div>;
}
