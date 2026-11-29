import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  label?: string;
  title: ReactNode;
  subtitle?: string;
  actions?: ReactNode;
  badge?: ReactNode;
  variant?: "beige" | "navy" | "white";
  className?: string;
}

const VARIANT_CLASSES = {
  beige: "bg-[var(--color-warm-beige)]",
  navy: "bg-[var(--color-navy)] text-white",
  white: "bg-white",
};

export function PageHero({
  label,
  title,
  subtitle,
  actions,
  badge,
  variant = "beige",
  className,
}: PageHeroProps) {
  const isNavy = variant === "navy";

  return (
    <section
      className={cn(
        "w-full pb-14 pt-10 sm:pb-16 sm:pt-12",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      <Container>
        {label && (
          <div className="mb-5">
            <SectionLabel withDot>{label}</SectionLabel>
          </div>
        )}

        <h1
          className={cn(
            "mb-5 font-[family-name:var(--font-playfair)] font-normal leading-[1.1] tracking-tight",
            "text-[36px] sm:text-[46px] lg:text-[54px]",
            isNavy ? "text-white" : "text-[var(--color-navy-deep)]"
          )}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={cn(
              "mb-7 max-w-2xl text-[17px] leading-relaxed sm:text-[18px]",
              isNavy ? "text-white/75" : "text-[var(--color-muted)]"
            )}
          >
            {subtitle}
          </p>
        )}

        {actions && <div className="flex flex-wrap gap-4">{actions}</div>}
        {badge && <div className="mt-6">{badge}</div>}
      </Container>
    </section>
  );
}
