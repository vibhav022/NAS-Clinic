"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

type AnchorButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: never;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;
export type VariantButtonProps =
  | Omit<AnchorButtonProps, "variant">
  | Omit<NativeButtonProps, "variant">;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "group bg-gradient-to-b from-[#14A5A2] via-[#0F8F8D] to-[#0A6463] text-white border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_22px_rgba(15,143,141,0.32)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_12px_28px_rgba(15,143,141,0.42)] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_2px_8px_rgba(15,143,141,0.25)]",
  secondary:
    "border border-[var(--color-navy)]/20 bg-white text-[var(--color-navy)] hover:bg-[var(--color-clinical-blue)]/50 hover:border-[var(--color-navy)]/40 shadow-sm",
};

const SIZE_CLASSES: Record<ButtonSize, Record<ButtonVariant, string>> = {
  md: {
    primary: "pl-5 pr-1.5 py-1.5 text-[14px] leading-5 gap-3",
    secondary: "px-5 py-2.5 text-[14px] leading-5 gap-2.5",
  },
  lg: {
    primary: "pl-6 sm:pl-7 pr-2 py-2 sm:py-2.5 text-[14px] sm:text-[15px] leading-5 gap-3.5 sm:gap-4",
    secondary: "px-7 py-3.5 text-[14px] leading-5 gap-2.5",
  },
};

const MotionLink = motion.create(Link);

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    leftIcon,
    rightIcon,
    ...rest
  } = props;

  const prefersReducedMotion = useReducedMotion();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { scale: 1.025 },
        whileTap: { scale: 0.975 },
        transition: { type: "spring" as const, stiffness: 450, damping: 25 },
      };

  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-[family-name:var(--font-manrope)] font-semibold tracking-[0.03em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)] disabled:pointer-events-none disabled:opacity-50 select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size][variant],
    className
  );

  const defaultArrow = (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M21.88 2.15a1.25 1.25 0 0 0-1.28-.27L2.3 8.35a1.25 1.25 0 0 0-.07 2.33l8.6 3.44 3.44 8.6a1.25 1.25 0 0 0 2.33-.07l6.47-18.3a1.25 1.25 0 0 0-1.19-1.55z" />
    </svg>
  );

  const content =
    variant === "primary" ? (
      <>
        {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
        <span className="font-semibold">{children}</span>
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-teal-dark)] shadow-[0_2px_8px_rgba(8,38,66,0.18)] transition-transform duration-300 ease-out group-hover:scale-105",
            size === "lg"
              ? "h-8 w-8 sm:h-9 sm:w-9"
              : "h-7 w-7 sm:h-7.5 sm:w-7.5"
          )}
        >
          {rightIcon ?? defaultArrow}
        </span>
      </>
    ) : (
      <>
        {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
        <span>{children}</span>
        {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
      </>
    );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      AnchorButtonProps,
      keyof SharedButtonProps
    >;

    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return (
        <motion.a
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          {...motionProps}
          {...(anchorRest as Record<string, unknown>)}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <MotionLink
        href={href}
        className={classes}
        {...motionProps}
        {...(anchorRest as Record<string, unknown>)}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      {...motionProps}
      {...(rest as Record<string, unknown>)}
    >
      {content}
    </motion.button>
  );
}

export function PrimaryButton(props: VariantButtonProps) {
  return <Button {...(props as ButtonProps)} variant="primary" />;
}

export function SecondaryButton(props: VariantButtonProps) {
  return <Button {...(props as ButtonProps)} variant="secondary" />;
}
