"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PmuServiceItem {
  name: string;
  description: string;
  kind: "brow" | "lip";
}

const PMU_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hi NAS Clinic, I’d like to enquire about your PMU services and consultation availability."
);

const PMU_SERVICES: PmuServiceItem[] = [
  {
    name: "Microblading",
    description: "Hair-like strokes that define the brows.",
    kind: "brow",
  },
  {
    name: "Lip Blush",
    description: "A soft tint that adds colour and definition to the lips.",
    kind: "lip",
  },
  {
    name: "Natural Brow Correction",
    description: "Refinement of the brow shape and balance.",
    kind: "brow",
  },
  {
    name: "Lip Tone Enhancement",
    description: "Subtle colour enhancement for a more even-looking lip tone.",
    kind: "lip",
  },
];

function PmuFeatureIcon({ kind }: { kind: "brow" | "lip" }) {
  if (kind === "brow") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-[18px] w-[18px] text-[#0F8F8D]"
      >
        <path
          d="M3.5 14.5C6.8 10.6 11.4 9 16.5 9.6c1.6.2 3 .7 4 1.3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M5.5 14.2c1.8-1.6 4.4-2.5 7.4-2.6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px] text-[#0F8F8D]"
    >
      <path
        d="M3.5 12c2.2-1.8 4.4-2.6 6.2-2.6 1 0 1.7.5 2.3 1 .6-.5 1.3-1 2.3-1 1.8 0 4 .8 6.2 2.6-2 2.9-5 4.5-8.5 4.5S5.5 14.9 3.5 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 12.1c2.4.7 5 .9 7.5.9s5.1-.2 7.5-.9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

/**
 * Editorial Permanent Makeup (PMU) showcase for the Skin & Aesthetics page.
 */
export function PmuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="pmu-heading"
      className="relative w-full overflow-hidden border-y border-[#082642]/[0.06] bg-white py-16 sm:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Minimal editorial copy, divider-separated rows & WhatsApp CTA */}
          <div className="lg:col-span-6">
            <AnimatedReveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F8F8D]">
                  Permanent Makeup (PMU)
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[#082642]/15"
                />
              </div>

              <h2
                id="pmu-heading"
                className="font-[family-name:var(--font-playfair)] text-[34px] font-normal leading-[1.12] tracking-[-0.015em] text-[#082642] sm:text-[42px] lg:text-[46px]"
              >
                Enhance Your{" "}
                <span className="block italic font-normal text-[#0F8F8D]">
                  Natural Beauty.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#082642]/70">
                Subtle enhancements. Beautifully defined features.
              </p>
            </AnimatedReveal>

            <StaggerContainer
              staggerDelay={THEME_CONFIG.motion.staggerDelay}
              className="mt-8 border-y border-[#082642]/10 divide-y divide-[#082642]/10"
            >
              {PMU_SERVICES.map((item) => {
                const serviceWhatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
                  `Hi NAS Clinic, I’d like to enquire about ${item.name} (PMU).`
                );

                return (
                  <StaggerItem key={item.name} yOffset={12}>
                    <a
                      href={serviceWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4 transition-colors duration-200 hover:bg-[#DCEFF2]/20 sm:px-2"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEFF2]/55 transition-colors duration-200 group-hover:bg-[#DCEFF2]">
                          <PmuFeatureIcon kind={item.kind} />
                        </span>
                        <div>
                          <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[#082642] transition-colors duration-200 group-hover:text-[#0F8F8D]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#082642]/65">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#0F8F8D]/70 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F8F8D]"
                      />
                    </a>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <div className="mt-8">
                <PrimaryButton
                  href={PMU_WHATSAPP_URL}
                  external
                  size="lg"
                  leftIcon={
                    <WhatsAppIcon
                      aria-hidden="true"
                      gradient
                      className="h-5 w-5"
                    />
                  }
                  className="w-full justify-between sm:w-auto"
                >
                  Enquire About PMU
                </PrimaryButton>
              </div>
            </AnimatedReveal>
          </div>

          {/* Right column: Single large editorial portrait with curved frame, teal glow & subtle parallax */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(15,143,141,0.16)_0%,rgba(220,239,242,0.55)_46%,transparent_72%)] blur-2xl"
            />

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay} yOffset={22}>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-tl-[104px] rounded-br-[104px] rounded-tr-[24px] rounded-bl-[24px] bg-[#DCEFF2]/25 shadow-[0_24px_60px_-20px_rgba(8,38,66,0.14)] ring-1 ring-[#082642]/8 sm:rounded-tl-[136px] sm:rounded-br-[136px] sm:rounded-tr-[28px] sm:rounded-bl-[28px] lg:max-w-[460px]">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: imageY }}
                  className="h-full w-full"
                >
                  <Image
                    src="/images/skin/pmu-editorial-portrait.jpg"
                    alt="Editorial beauty portrait showcasing naturally defined eyebrows and soft lip blush"
                    width={896}
                    height={1200}
                    sizes="(max-width: 1024px) 92vw, 460px"
                    className="h-full w-full scale-[1.06] object-cover object-center"
                  />
                </motion.div>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
