import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: ReactNode;
  withDot?: boolean;
  className?: string;
}

export function SectionLabel({
  children,
  withDot = false,
  className,
}: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      {withDot ? (
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[var(--color-teal)]"
        />
      ) : null}
      <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
        {children}
      </span>
    </div>
  );
}
