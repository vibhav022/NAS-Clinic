"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Button";
import { CLINIC_CONFIG } from "@/config/clinic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DoctorSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0, y = 18, duration = 0.55) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration, delay, ease: EASE },
      };

  return (
    <section
      aria-labelledby="doctor-heading"
      className="w-full overflow-x-clip bg-[var(--color-surface-ivory)] py-10 md:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[42fr_58fr] md:gap-12 lg:grid-cols-[40fr_60fr] lg:gap-16">
          {/* Portrait Column (40% on desktop) */}
          <div className="mx-auto w-full max-w-[260px] md:max-w-none">
            <motion.div {...reveal(0, 22, 0.65)} className="relative">
              {/* Arch-shaped container with sage-green background */}
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-t-full rounded-b-[20px] bg-[#DCE5DF] md:aspect-[3/4] md:rounded-b-[24px]">
                <Image
                  src="/images/dr-alfia-portrait.webp"
                  alt={`${CLINIC_CONFIG.doctor.name} — ${CLINIC_CONFIG.doctor.role} at ${CLINIC_CONFIG.brand.name}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 260px, (max-width: 1023px) 42vw, 480px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          </div>

          {/* Editorial Content Column (60% on desktop) */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left lg:pl-4">
            <motion.span
              {...reveal(0.05, 12, 0.45)}
              className="mb-2 inline-flex items-center gap-2 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-teal-dark)] md:mb-4"
            >
              MEET YOUR DOCTOR
            </motion.span>

            <motion.h2
              id="doctor-heading"
              {...reveal(0.12, 16, 0.55)}
              className="mb-2.5 font-[family-name:var(--font-playfair)] text-[clamp(1.85rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-tight text-[var(--color-navy-deep)] md:mb-5"
            >
              Care That Begins With{" "}
              <span className="italic font-normal text-[var(--color-teal-dark)]">
                Understanding.
              </span>
            </motion.h2>

            <motion.div
              {...reveal(0.2, 14, 0.5)}
              className="mb-5 font-[family-name:var(--font-manrope)] text-[clamp(0.9rem,1.4vw,1.0625rem)] font-medium tracking-[0.01em] text-[var(--color-muted)] md:mb-9"
            >
              <p className="font-semibold text-[var(--color-navy)]">
                {CLINIC_CONFIG.doctor.name}
              </p>
              <p className="mt-0.5 text-[14.5px] text-[var(--color-muted)] md:text-[15.5px]">
                {CLINIC_CONFIG.doctor.credentials}
              </p>
              <p className="mt-1 text-[14.5px] font-medium text-[var(--color-teal-dark)] md:text-[15.5px]">
                Founder – NAS Homoeopathy &amp; Aesthetic Clinic, NAS Women&apos;s
                Wellness and AlBeauty Skincare
              </p>
            </motion.div>

            <motion.div
              {...reveal(0.28, 14, 0.5)}
              className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:gap-6"
            >
              <PrimaryButton
                href="/book-appointment"
                size="lg"
                rightIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="min-h-[44px] w-full justify-between transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                Book a Consultation
              </PrimaryButton>

              <Link
                href="/doctor"
                className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-semibold tracking-[0.02em] text-[var(--color-navy)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--color-teal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
              >
                <span>Meet Dr. Alfia</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-teal)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
