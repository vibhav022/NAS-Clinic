"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CLINIC_CONFIG } from "@/config/clinic";
import { FOOTER_LEGAL_LINKS } from "@/config/navigation";

export function FooterBottomBar() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pb-14 pt-6 text-[12.5px] text-white/65 sm:pb-2 md:flex-row md:pr-52 lg:mt-14 lg:pr-56">
      <p className="text-center md:text-left">
        © {currentYear} {CLINIC_CONFIG.brand.name}. All rights reserved.
      </p>

      <nav
        aria-label="Legal"
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-[family-name:var(--font-manrope)] font-medium"
      >
        {FOOTER_LEGAL_LINKS.map((item, idx) => (
          <div key={item.label} className="flex items-center gap-6">
            {idx > 0 ? (
              <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            ) : null}
            <Link
              href={item.href}
              className="rounded-md py-1 text-white/70 transition-colors duration-200 hover:text-[var(--color-clinical-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
            >
              {item.label}
            </Link>
          </div>
        ))}
      </nav>
    </div>
  );
}
