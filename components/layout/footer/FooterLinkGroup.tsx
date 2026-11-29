import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { FooterLinkItem } from "@/types";

interface FooterLinkGroupProps {
  heading: string;
  icon?: ReactNode;
  links: FooterLinkItem[];
}

export function FooterLinkGroup({ heading, icon, links }: FooterLinkGroupProps) {
  return (
    <div className="flex flex-col">
      {icon ? (
        <span aria-hidden="true" className="mb-2.5 text-[#24B8B5]">
          {icon}
        </span>
      ) : null}

      <h3 className="mb-4 font-[family-name:var(--font-manrope)] text-[15px] font-semibold tracking-wide text-white">
        {heading}
      </h3>

      <ul className="space-y-1.5 text-[13.5px] text-white/75">
        {links.map((item) => (
          <li key={item.label}>
            {item.isImplemented ? (
              <Link
                href={item.href}
                className="group inline-flex w-full max-w-[210px] items-center justify-between gap-2 rounded-md py-1.5 pr-1 transition-colors duration-200 hover:text-[var(--color-clinical-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
              >
                <span>{item.label}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-white/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#24B8B5]"
                />
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex w-full max-w-[210px] cursor-not-allowed items-center justify-between gap-2 py-1.5 pr-1 text-white/45"
              >
                <span>{item.label}</span>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 opacity-40" />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
