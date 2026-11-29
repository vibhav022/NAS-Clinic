"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  amount?: number | "some" | "all";
  once?: boolean;
}

export function StaggerContainer({
  children,
  staggerDelay = THEME_CONFIG.motion.staggerDelay,
  className,
  amount = 0.15,
  once = true,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  yOffset = 20,
}: {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: THEME_CONFIG.motion.duration,
            ease: THEME_CONFIG.motion.ease,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
