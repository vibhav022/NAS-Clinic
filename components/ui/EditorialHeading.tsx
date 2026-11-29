import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EditorialHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "lg" | "md";
  className?: string;
  id?: string;
}

const SIZE_CLASSES: Record<NonNullable<EditorialHeadingProps["size"]>, string> = {
  hero: "text-[36px] leading-[1.12] tracking-[-0.02em] sm:text-[46px] lg:text-[56px] lg:leading-[1.08]",
  lg: "text-[28px] leading-[1.2] tracking-[-0.01em] sm:text-[36px] lg:text-[40px] lg:leading-[1.18]",
  md: "text-[22px] leading-[1.28] sm:text-[26px]",
};

export function EditorialHeading({
  children,
  as: Tag = "h2",
  size = "lg",
  className,
  id,
}: EditorialHeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-[family-name:var(--font-playfair)] font-normal text-[var(--color-navy-deep)]",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Tag>
  );
}
