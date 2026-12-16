import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  external?: boolean;
}

export function TextLink({
  href,
  children,
  className,
  showArrow = true,
  external = false,
}: TextLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-2 font-[family-name:var(--font-manrope)] text-[14px] font-semibold tracking-[0.03em] text-[var(--color-teal-dark)] transition-colors duration-200 hover:text-[var(--color-navy)]",
    className
  );

  const inner = (
    <>
      <span className="border-b border-transparent transition-colors duration-200 group-hover:border-current">
        {children}
      </span>
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
