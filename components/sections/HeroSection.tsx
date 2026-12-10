"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Leaf } from "lucide-react";
import { useEffect, useRef } from "react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ENQUIRY_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I have a question about your treatments and consultations."
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const portraitX = useSpring(rawMouseX, { stiffness: 120, damping: 24 });
  const portraitY = useSpring(rawMouseY, { stiffness: 120, damping: 24 });
  const glowX = useTransform(portraitX, (v) => -v * 0.7);
  const glowY = useTransform(portraitY, (v) => -v * 0.7);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const desktopQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    if (!desktopQuery.matches) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    function handleMouseMove(e: MouseEvent) {
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rawMouseX.set(nx * 10);
      rawMouseY.set(ny * 8);
    }

    function handleMouseLeave() {
      rawMouseX.set(0);
      rawMouseY.set(0);
    }

    sectionEl.addEventListener("mousemove", handleMouseMove, { passive: true });
    sectionEl.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      sectionEl.removeEventListener("mousemove", handleMouseMove);
      sectionEl.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, rawMouseX, rawMouseY]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative -mt-20 w-full overflow-hidden bg-[var(--color-surface-ivory)] pb-8 pt-28 md:pb-16 md:pt-32"
    >
      {/* Subtle botanical & organic background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft ambient sage-teal wash on the right */}
        <div className="absolute -right-24 top-0 h-[75%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(209,227,212,0.42)_0%,transparent_70%)] blur-3xl" />

        {/* Blurred botanical leaf silhouette — top left */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute -left-10 top-12 h-44 w-44 text-[#5b7f6c]/20 blur-[5px] sm:h-56 sm:w-56"
        >
          <path
            d="M20 40C75 45 120 72 150 118C102 118 62 96 20 40Z"
            fill="currentColor"
          />
          <path
            d="M8 95C60 95 104 116 134 156C88 158 46 138 8 95Z"
            fill="currentColor"
          />
          <path
            d="M42 150C88 145 126 160 154 192C112 198 72 184 42 150Z"
            fill="currentColor"
          />
        </svg>

        {/* Blurred botanical leaf silhouette — top right */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute -right-10 top-14 h-44 w-44 -scale-x-100 text-[#5b7f6c]/20 blur-[5px] sm:h-56 sm:w-56"
        >
          <path
            d="M20 40C75 45 120 72 150 118C102 118 62 96 20 40Z"
            fill="currentColor"
          />
          <path
            d="M8 95C60 95 104 116 134 156C88 158 46 138 8 95Z"
            fill="currentColor"
          />
        </svg>

        {/* Soft organic sage wave along the bottom-left */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-24 w-full sm:h-32"
        >
          <path
            d="M0,72 C240,140 460,28 760,92 C1060,156 1280,118 1440,84 L1440,160 L0,160 Z"
            fill="rgba(211, 226, 212, 0.35)"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-6 md:min-h-[calc(82vh-80px)] md:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pr-8">
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 0.5} inView={false}>
              <div className="mb-3 flex items-center gap-2.5 md:mb-5 md:gap-3">
                <Leaf
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-teal-dark)]"
                />
                <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-teal-dark)] md:text-[12px] md:tracking-[0.22em]">
                  NAS Homoeopathy and Aesthetic Clinic
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px w-16 bg-[var(--color-teal-dark)]/25 sm:inline-block"
                />
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay} inView={false}>
              <EditorialHeading
                as="h1"
                size="hero"
                className="mb-3 text-[clamp(2rem,8.5vw,2.4rem)] leading-[1.12] text-[var(--color-navy-deep)] md:mb-6 md:text-[46px] lg:text-[56px] lg:leading-[1.08]"
              >
                <span id="hero-heading" className="block">
                  <span className="italic font-normal">Holistic Healing</span>{" "}
                  Meets
                  <br className="hidden sm:inline" />{" "}
                  <span className="italic font-normal text-[var(--color-teal-dark)]">
                    Modern Aesthetics.
                  </span>
                </span>
              </EditorialHeading>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2} inView={false}>
              <p className="mb-5 max-w-xl text-[15.5px] leading-[1.58] text-[var(--color-muted)] md:mb-8 md:text-[18px] md:leading-[1.65]">
                Personalised homoeopathy, advanced aesthetics and holistic
                wellness designed around you.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3} inView={false}>
              <div className="flex flex-col items-start gap-2.5 md:flex-row md:flex-wrap md:items-center md:gap-4">
                <div className="w-full md:w-auto">
                  <PrimaryButton
                    href="/book-appointment"
                    size="lg"
                    leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                    rightIcon={<ArrowRight aria-hidden="true" className="h-4 w-4" />}
                    className="min-h-[48px] w-full justify-between md:w-auto"
                  >
                    Book Consultation
                  </PrimaryButton>
                </div>

                {/* Compact Explore Treatments link on mobile (<768px) */}
                <a
                  href="#expertise"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-teal-dark)] transition-colors hover:text-[var(--color-navy)] md:hidden"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>

                {/* WhatsApp Us button preserved at 768px+ */}
                <div className="hidden md:block">
                  <SecondaryButton
                    href={ENQUIRY_WHATSAPP_URL}
                    external
                    size="lg"
                    leftIcon={
                      <WhatsAppIcon
                        aria-hidden="true"
                        gradient
                        className="h-5 w-5"
                      />
                    }
                  >
                    WhatsApp Us
                  </SecondaryButton>
                </div>
              </div>
            </AnimatedReveal>
          </div>

          {/* Right Editorial Imagery Column — Doctor Portrait with Arched Sage Backdrop */}
          <div className="relative lg:col-span-5">
            <AnimatedReveal
              delay={THEME_CONFIG.motion.staggerDelay * 1.5}
              yOffset={22}
              inView={false}
            >
              <div className="relative mx-auto max-w-[440px] lg:max-w-none">
                {/* Soft arched sage backdrop behind Dr. Alfia */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-0 top-[10%] rounded-t-full border border-white/60 bg-gradient-to-b from-[#d2e2d4]/80 via-[#e5efe6]/70 to-transparent"
                />

                {/* Minimal soft glow at the bottom behind the figure */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReducedMotion ? undefined : { x: glowX, y: glowY }}
                  className="pointer-events-none absolute inset-x-10 bottom-0 h-[35%] rounded-full bg-gradient-to-t from-[var(--color-clinical-blue)]/45 via-[var(--color-teal)]/15 to-transparent blur-2xl will-change-transform"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                        scale: [1, 1.03, 1],
                        opacity: [0.3, 0.45, 0.3],
                      }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                  }
                />

                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: portraitX, y: imageY }
                  }
                  className="relative w-full"
                >
                  <motion.div
                    style={prefersReducedMotion ? undefined : { y: portraitY }}
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                            y: [0, -6, 0],
                          }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                      }
                    >
                      <Image
                        src="/images/dr-alfia-hero.png"
                        alt={`${CLINIC_CONFIG.doctor.name} — ${CLINIC_CONFIG.doctor.role} at NAS Homoeopathy & Aesthetic Clinic, Coimbatore`}
                        width={935}
                        height={1024}
                        priority
                        sizes="(max-width: 639px) 88vw, (max-width: 1024px) 440px, 42vw"
                        className="relative z-10 w-full max-md:h-[290px] max-md:object-cover max-md:object-top drop-shadow-[0_18px_36px_rgba(10,37,64,0.10)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Doctor Name & Credentials Caption */}
                <div className="relative z-20 -mt-1 text-center md:-mt-2">
                  <p className="font-[family-name:var(--font-playfair)] text-[22px] font-normal leading-tight tracking-[-0.01em] text-[var(--color-navy-deep)] md:text-[30px]">
                    {CLINIC_CONFIG.doctor.name}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-manrope)] text-[12.5px] font-medium tracking-[0.04em] text-[var(--color-navy)]/80 md:mt-1 md:text-[14px]">
                    {CLINIC_CONFIG.doctor.credentials}
                  </p>
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
