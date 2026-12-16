"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Activity, ArrowUpRight, Droplets, Flower2, Sprout } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WELLNESS_PILLARS = [
  {
    icon: Sprout,
    title: "Nutrition",
    subtitle: "Sustainable nourishment & metabolic balance",
  },
  {
    icon: Droplets,
    title: "Homoeopathy",
    subtitle: "Individualised constitutional root-cause care",
  },
  {
    icon: Flower2,
    title: "Yoga",
    subtitle: "Mind-body harmony & restorative breathwork",
  },
  {
    icon: Activity,
    title: "Exercise",
    subtitle: "Physio-guided strength & active mobility",
  },
] as const;

export function WellnessSection() {
  const prefersReducedMotion = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setEnableParallax(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawTranslateX = useMotionValue(0);
  const rawTranslateY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 20, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const translateX = useSpring(rawTranslateX, springConfig);
  const translateY = useSpring(rawTranslateY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!enableParallax || prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      // Max 3 degrees tilt
      rawRotateY.set(nx * 6);
      rawRotateX.set(-ny * 6);
      rawTranslateX.set(nx * 10);
      rawTranslateY.set(ny * 10);
    },
    [enableParallax, prefersReducedMotion, rawRotateX, rawRotateY, rawTranslateX, rawTranslateY]
  );

  const handleMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawTranslateX.set(0);
    rawTranslateY.set(0);
  }, [rawRotateX, rawRotateY, rawTranslateX, rawTranslateY]);

  const revealEase = THEME_CONFIG.motion.ease;

  return (
    <section
      aria-label="NAS Women's Wellness"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F5F1EB]/75 to-white py-8 sm:py-10 md:py-20 lg:py-28"
    >
      {/* Ambient Background Layer (pointer-events-none, behind content) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Warm soft radial wash */}
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,239,242,0.55)_0%,transparent_70%)]" />
        <div className="absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(15,143,141,0.12)_0%,transparent_70%)]" />

        {/* Subtle botanical leaf silhouettes */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute -left-10 bottom-8 hidden h-64 w-64 text-[#0F8F8D] opacity-[0.06] md:block"
        >
          <path
            d="M40 200C40 120 96 56 184 40C168 128 112 184 40 200Z"
            fill="currentColor"
          />
          <path
            d="M40 200C92 148 136 96 184 40"
            stroke="#082642"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 200 200"
          fill="none"
          className="absolute right-6 top-8 hidden h-48 w-48 text-[#082642] opacity-[0.045] lg:block"
        >
          <path
            d="M170 30C110 38 62 84 44 156C112 142 158 96 170 30Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Mobile Card Layout (< 640px) */}
      <div className="relative z-10 px-4 sm:hidden">
        <article className="overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-sm">
          <div className="w-full overflow-hidden">
            <Image
              src="/images/wellness-program-360.webp"
              alt="NAS Women's Wellness — Our 360° Wellness Approach featuring Nutrition, Homoeopathy, Yoga, and Exercise"
              width={720}
              height={900}
              loading="lazy"
              sizes="calc(100vw - 32px)"
              className="block h-auto w-full"
            />
          </div>

          <div className="p-[18px]">
            <SectionLabel className="mb-2">
              NAS WOMEN&apos;S WELLNESS
            </SectionLabel>

            <EditorialHeading as="h2" className="mb-3 text-[28px] leading-[1.15]">
              A Holistic Approach to{" "}
              <span className="italic font-normal text-[var(--color-teal-dark)]">
                Women&apos;s Wellness.
              </span>
            </EditorialHeading>

            <p className="mb-5 text-[14.5px] leading-relaxed text-[var(--color-muted)]">
              Our 360° wellness approach honours the interconnected rhythm of
              women&apos;s health — uniting clinical homoeopathy, sustainable
              nutrition, mindful yoga, and guided movement for lasting balance.
            </p>

            {/* 2x2 Pillars on typical phones, single column below 340px */}
            <div className="mb-5 grid grid-cols-1 gap-2.5 min-[340px]:grid-cols-2">
              {WELLNESS_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col items-start gap-2 rounded-xl border border-[#082642]/10 bg-[var(--color-surface-ivory)]/55 p-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DCEFF2]/80 text-[#0F8F8D]">
                    <pillar.icon aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-manrope)] text-[13.5px] font-bold tracking-tight text-[#082642]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[12px] leading-snug text-[var(--color-muted)]">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <PrimaryButton
                href="/book-appointment?service=wellness&mode=online"
                size="lg"
                className="w-full"
              >
                Join Wellness Program
              </PrimaryButton>

              <Link
                href="/wellness"
                className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-semibold tracking-[0.02em] text-[var(--color-navy)] transition-colors hover:text-[var(--color-teal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
              >
                <span>Explore Wellness</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-teal)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </article>
      </div>

      {/* Preserved Tablet & Desktop Layout (>= 640px) */}
      <Container className="relative z-10 hidden sm:block">
        <div className="grid grid-cols-1 items-center gap-7 md:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side — Editorial Content, 4 Pillars, CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: revealEase }}
            >
              <SectionLabel className="mb-3">
                NAS WOMEN&apos;S WELLNESS
              </SectionLabel>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08, ease: revealEase }}
            >
              <EditorialHeading as="h2" id="wellness-heading" className="mb-5">
                A Holistic Approach to{" "}
                <span className="italic font-normal text-[var(--color-teal-dark)]">
                  Women&apos;s Wellness.
                </span>
              </EditorialHeading>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.16, ease: revealEase }}
              className="mb-8 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)] sm:text-[17px]"
            >
              Our 360° wellness approach honours the interconnected rhythm of
              women&apos;s health — uniting clinical homoeopathy, sustainable
              nutrition, mindful yoga, and guided movement for lasting balance.
            </motion.p>

            {/* Four Minimal Wellness Pillars — 2x2 on typical phones, stacked below 340px */}
            <div className="mb-6 grid grid-cols-1 gap-2.5 min-[340px]:grid-cols-2 md:mb-9 md:gap-3.5">
              {WELLNESS_PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.22 + index * 0.07,
                    ease: revealEase,
                  }}
                  className="group flex flex-col items-start gap-2 rounded-2xl border border-[#082642]/8 bg-white/75 p-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0F8F8D]/30 hover:bg-white hover:shadow-[0_12px_30px_-10px_rgba(15,143,141,0.22)] md:flex-row md:gap-3.5 md:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCEFF2]/70 text-[#0F8F8D] transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#0F8F8D] group-hover:text-white md:h-10 md:w-10">
                    <pillar.icon aria-hidden="true" className="h-4 w-4 md:h-5 md:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-manrope)] text-[13.5px] font-bold tracking-tight text-[#082642] md:text-[14px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--color-muted)] md:text-[12.5px]">
                      {pillar.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.48, ease: revealEase }}
              className="flex flex-wrap items-center gap-4"
            >
              <PrimaryButton
                href="/book-appointment?service=wellness&mode=online"
                size="lg"
              >
                Join Wellness Program
              </PrimaryButton>
              <SecondaryButton href="/wellness" size="lg">
                Explore Wellness
              </SecondaryButton>
            </motion.div>
          </div>

          {/* Right Side — Layered Floating 360° Wellness Visual */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex items-center justify-center py-4 lg:col-span-6 lg:py-8"
            style={{ perspective: 1100 }}
          >
            {/* Ambient Glowing Orbs & Concentric Circles Behind Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {/* Primary diffused teal glow */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1, 1.06, 1],
                        opacity: [0.55, 0.78, 0.55],
                      }
                }
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-[78%] w-[78%] rounded-full bg-[radial-gradient(circle,rgba(15,143,141,0.22)_0%,rgba(220,239,242,0.45)_45%,transparent_72%)]"
              />

              {/* Secondary soft drifting clinical blue orb */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [-14, 14, -14],
                        y: [10, -10, 10],
                        opacity: [0.4, 0.65, 0.4],
                      }
                }
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-4 top-8 hidden h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(220,239,242,0.75)_0%,transparent_70%)] md:block"
              />

              {/* Tertiary warm beige & navy depth orb */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [10, -12, 10],
                        y: [-8, 12, -8],
                        opacity: [0.35, 0.55, 0.35],
                      }
                }
                transition={{
                  duration: 13,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 bottom-6 hidden h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(8,38,66,0.08)_0%,rgba(245,241,235,0.6)_50%,transparent_72%)] md:block"
              />

              {/* Thin concentric decorative circles */}
              <div className="absolute h-[86%] w-[86%] max-h-[460px] max-w-[460px] rounded-full border border-[#0F8F8D]/15" />
              <div className="hidden h-[100%] w-[100%] max-h-[540px] max-w-[540px] rounded-full border border-[#082642]/8 md:block" />
            </div>

            {/* Scroll Reveal + Floating + Cursor Parallax Image Composition */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.96, y: 18 }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: revealEase }}
              style={
                enableParallax && !prefersReducedMotion
                  ? {
                      rotateX,
                      rotateY,
                      x: translateX,
                      y: translateY,
                      transformStyle: "preserve-3d",
                    }
                  : undefined
              }
              className="relative z-10 w-full max-w-[440px] sm:max-w-[470px] lg:max-w-[500px]"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-4, 4, -4] }
                }
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-15px_rgba(8,38,66,0.18),0_8px_24px_-8px_rgba(15,143,141,0.15)]"
              >
                <Image
                  src="/images/wellness-program-360.webp"
                  alt="NAS Women's Wellness — Our 360° Wellness Approach featuring Nutrition, Homoeopathy, Yoga, and Exercise"
                  width={720}
                  height={900}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 470px, 500px"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
