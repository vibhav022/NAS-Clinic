"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AnimatedRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
  amount?: number | "some" | "all";
}

export function AnimatedReveal({
  children,
  delay = 0,
  yOffset = 20,
  className,
  inView = true,
  once = true,
  amount = 0.15,
}: AnimatedRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const animationProps = inView
    ? {
        initial: { opacity: 0, y: yOffset },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once, amount },
      }
    : {
        initial: { opacity: 0, y: yOffset },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <motion.div
      {...animationProps}
      transition={{
        duration: THEME_CONFIG.motion.duration,
        delay,
        ease: THEME_CONFIG.motion.ease,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
