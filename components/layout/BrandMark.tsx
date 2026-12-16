import Image from "next/image";
import Link from "next/link";
import { CLINIC_CONFIG } from "@/config/clinic";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "default" | "large" | "xl";
  className?: string;
  imageClassName?: string;
}

/**
 * Official NAS Clinic 3D logo lockup.
 * Features:
 * - Transparent background (white border canvas completely removed).
 * - Multi-tiered 3D clinical drop shadow and tactile depth.
 * - Sized large and bold with smooth hover elevation.
 */
export function BrandMark({
  variant = "dark",
  size = "default",
  className,
  imageClassName,
}: BrandMarkProps) {
  const sizeClasses = {
    default: "h-14 sm:h-16 md:h-16",
    large: "h-18 sm:h-20 md:h-22",
    xl: "h-20 sm:h-24 md:h-28",
  }[size];

  return (
    <Link
      href="/"
      aria-label={`${CLINIC_CONFIG.brand.name} — Home`}
      className={cn(
        "group inline-flex shrink-0 items-center transition-transform duration-300 ease-out hover:scale-[1.03]",
        className
      )}
    >
      <Image
        src="/branding/nas-logo.webp"
        alt={CLINIC_CONFIG.brand.name}
        width={320}
        height={176}
        loading={variant === "light" ? "lazy" : "eager"}
        sizes="(max-width: 767px) 100px, 120px"
        className={cn(
          "w-auto object-contain transition-all duration-300 ease-out",
          sizeClasses,
          variant === "light"
            ? "brightness-0 invert drop-shadow-[0_4px_12px_rgba(255,255,255,0.3)] group-hover:drop-shadow-[0_8px_20px_rgba(255,255,255,0.5)]"
            : "drop-shadow-[0_2px_4px_rgba(8,38,66,0.18)] drop-shadow-[0_6px_14px_rgba(8,38,66,0.14)] group-hover:drop-shadow-[0_10px_22px_rgba(15,143,141,0.25)]",
          imageClassName
        )}
      />
    </Link>
  );
}
