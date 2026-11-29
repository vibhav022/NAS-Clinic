import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("w-full", className)}>
      <Container>
        <ol className="flex flex-wrap items-center gap-1 py-3 font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em]">
          <li className="flex items-center gap-1">
            <Link
              href="/"
              className="text-[var(--color-teal)] transition-colors hover:text-[var(--color-navy)]"
            >
              <Home aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={item.label} className="flex items-center gap-1">
              <ChevronRight
                aria-hidden="true"
                className="h-3 w-3 text-[var(--color-outline)]"
              />
              {item.href && index < items.length - 1 ? (
                <Link
                  href={item.href}
                  className="text-[var(--color-teal)] transition-colors hover:text-[var(--color-navy)]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={index === items.length - 1 ? "page" : undefined}
                  className="text-[var(--color-muted)]"
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </nav>
  );
}
