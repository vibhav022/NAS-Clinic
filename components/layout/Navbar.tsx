"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileTreatmentsOpen, setIsMobileTreatmentsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 md:px-6 md:pt-4 pointer-events-none">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-14 md:h-[72px] max-w-[1320px] items-center justify-between gap-4 rounded-full px-4 md:px-6 transition-all duration-300 ease-out border",
          isScrolled
            ? "border-[var(--color-border-hairline)] bg-white/90 shadow-[0_10px_32px_rgba(8,38,66,0.10)] backdrop-blur-xl"
            : "border-white/80 bg-white/95 shadow-[0_6px_24px_rgba(8,38,66,0.06)] backdrop-blur-md"
        )}
      >
        <BrandMark
          variant="dark"
          imageClassName="max-md:h-11 md:h-14 -translate-y-0.5 md:-translate-y-1"
        />

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.children && item.children.length > 0) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    aria-controls="treatments-dropdown-menu"
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    className="group relative inline-flex items-center gap-1 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-semibold tracking-[0.02em] text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-navy)]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 text-[var(--color-outline)] transition-transform duration-200",
                        isDropdownOpen && "rotate-180 text-[var(--color-teal)]"
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-[var(--color-teal)] transition-transform duration-300 ease-out origin-center",
                        isDropdownOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen ? (
                      <motion.div
                        id="treatments-dropdown-menu"
                        role="menu"
                        aria-label="Treatments submenu"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 origin-top-left"
                      >
                        <div className="min-w-[260px] rounded-xl border border-[var(--color-border-hairline)] bg-white p-2 shadow-[var(--shadow-whisper)]">
                          {item.children.map((child) =>
                            child.isImplemented ? (
                              <Link
                                key={child.label}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setIsDropdownOpen(false)}
                                className="block rounded-lg px-4 py-2.5 transition-colors hover:bg-[var(--color-surface-container)]"
                              >
                                <span className="block font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-[12px] text-[var(--color-muted)]">
                                    {child.description}
                                  </span>
                                ) : null}
                              </Link>
                            ) : (
                              <span
                                key={child.label}
                                role="menuitem"
                                aria-disabled="true"
                                title="Planned for Phase 2"
                                className="block cursor-not-allowed rounded-lg px-4 py-2.5 opacity-75 transition-colors hover:bg-[var(--color-surface-low)]"
                              >
                                <span className="flex items-center justify-between font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                                  <span>{child.label}</span>
                                  <span className="rounded bg-[var(--color-clinical-blue)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-navy)]">
                                    Phase 2
                                  </span>
                                </span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-[12px] text-[var(--color-muted)]">
                                    {child.description}
                                  </span>
                                ) : null}
                              </span>
                            )
                          )}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            const isActive = pathname === item.href;

            if (!item.isImplemented) {
              return (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title={`${item.label} — Planned for Phase 2`}
                  className="cursor-not-allowed font-[family-name:var(--font-manrope)] text-[14px] font-semibold tracking-[0.02em] text-[var(--color-muted)]/70"
                >
                  {item.label}
                </span>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative py-2 font-[family-name:var(--font-manrope)] text-[14px] tracking-[0.02em] transition-colors duration-200",
                  isActive
                    ? "font-bold text-[var(--color-navy-deep)]"
                    : "font-semibold text-[var(--color-muted)] hover:text-[var(--color-navy)]"
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-[var(--color-teal)] transition-transform duration-300 ease-out origin-center",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden xl:block">
            <PrimaryButton
              href="/book-appointment"
              size="md"
              rightIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
            >
              Book Consultation
            </PrimaryButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] md:h-10 md:w-10 md:rounded-lg xl:hidden"
          >
            {isMobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1320px] overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-[0_12px_32px_rgba(8,38,66,0.1)] xl:hidden"
          >
            <Container className="py-5">
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  if (item.children && item.children.length > 0) {
                    return (
                      <div key={item.label} className="py-1">
                        <button
                          type="button"
                          aria-expanded={isMobileTreatmentsOpen}
                          onClick={() =>
                            setIsMobileTreatmentsOpen((prev) => !prev)
                          }
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-low)]"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 text-[var(--color-teal)] transition-transform duration-200",
                              isMobileTreatmentsOpen && "rotate-180"
                            )}
                          />
                        </button>

                        <AnimatePresence>
                          {isMobileTreatmentsOpen ? (
                            <motion.div
                              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="mt-1 space-y-1 overflow-hidden border-l-2 border-[var(--color-clinical-blue)] pl-4 ml-3"
                            >
                              {item.children.map((child) =>
                                child.isImplemented ? (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[var(--color-navy)] hover:bg-[var(--color-surface-low)]"
                                  >
                                    {child.label}
                                  </Link>
                                ) : (
                                  <span
                                    key={child.label}
                                    aria-disabled="true"
                                    className="flex items-center justify-between rounded-lg px-3 py-2 text-[14px] text-[var(--color-muted)]"
                                  >
                                    <span>{child.label}</span>
                                    <span className="rounded bg-[var(--color-clinical-blue)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--color-navy)]">
                                      Phase 2
                                    </span>
                                  </span>
                                )
                              )}
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  if (!item.isImplemented) {
                    return (
                      <span
                        key={item.label}
                        aria-disabled="true"
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[var(--color-muted)]/70"
                      >
                        <span>{item.label}</span>
                        <span className="rounded bg-[var(--color-surface-container)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--color-muted)]">
                          Phase 2
                        </span>
                      </span>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="rounded-lg px-3 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[var(--color-navy-deep)] hover:bg-[var(--color-surface-low)]"
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border-hairline)] pt-4">
                  <PrimaryButton
                    href="/book-appointment"
                    size="md"
                    rightIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                    className="w-full"
                  >
                    Book Consultation
                  </PrimaryButton>
                </div>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
