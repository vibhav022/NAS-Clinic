import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { THEME_CONFIG } from "@/config/theme";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main";
}

export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        THEME_CONFIG.containerMaxWidth,
        className
      )}
    >
      {children}
    </Component>
  );
}
