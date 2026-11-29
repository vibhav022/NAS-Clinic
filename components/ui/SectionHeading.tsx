import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
  className?: string;
}

export function SectionHeading({
  children,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-manrope)] text-2xl font-semibold tracking-[-0.01em] text-[var(--color-navy)] sm:text-[28px] sm:leading-[36px]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
