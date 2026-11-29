"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.36,
        ease: THEME_CONFIG.motion.ease,
      }}
    >
      {children}
    </motion.div>
  );
}
