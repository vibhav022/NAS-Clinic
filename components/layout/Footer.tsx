"use client";

import { Leaf, Sparkles } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import {
  FooterBackground,
  FooterTopWave,
} from "@/components/layout/footer/FooterBackground";
import { FooterBottomBar } from "@/components/layout/footer/FooterBottomBar";
import { FooterBrand } from "@/components/layout/footer/FooterBrand";
import { FooterContact } from "@/components/layout/footer/FooterContact";
import { FooterLinkGroup } from "@/components/layout/footer/FooterLinkGroup";
import { Container } from "@/components/ui/Container";
import {
  FOOTER_TREATMENT_LINKS,
  FOOTER_WELLNESS_LINKS,
} from "@/config/navigation";

export function Footer() {
  return (
    <footer className="relative w-full overflow-x-clip px-2.5 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-6 lg:px-8 lg:pb-6">
      <div className="mx-auto max-w-[1440px]">
        {/* Seamless Organic Curved Top Edge */}
        <FooterTopWave />

        {/* Main Curved Navy Card */}
        <div className="relative -mt-px overflow-hidden rounded-b-[28px] border-x border-b border-[rgba(220,239,242,0.16)] bg-[#082642] text-white shadow-[0_24px_64px_rgba(8,38,66,0.22)] md:rounded-b-[48px] xl:rounded-b-[72px]">
          <FooterBackground />

          <Container className="relative z-10 pb-6 pt-6 sm:pb-8 sm:pt-8 lg:pt-10">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-12 xl:gap-x-8">
              {/* Column 1: Brand Identity */}
              <AnimatedReveal
                delay={0}
                yOffset={16}
                amount={0.08}
                className="xl:col-span-4 xl:pr-4"
              >
                <FooterBrand />
              </AnimatedReveal>

              {/* Columns 2 & 3: Treatments + Wellness & Care (2-col on mobile >=380px, direct grid items on md/xl) */}
              <div className="grid grid-cols-1 gap-8 min-[380px]:grid-cols-2 md:contents">
                <AnimatedReveal
                  delay={0.08}
                  yOffset={16}
                  amount={0.08}
                  className="xl:col-span-2 xl:pt-2"
                >
                  <FooterLinkGroup
                    heading="Treatments"
                    icon={<Leaf className="h-4 w-4" />}
                    links={FOOTER_TREATMENT_LINKS}
                  />
                </AnimatedReveal>

                <AnimatedReveal
                  delay={0.14}
                  yOffset={16}
                  amount={0.08}
                  className="xl:col-span-2 xl:pt-2"
                >
                  <FooterLinkGroup
                    heading="Wellness & Care"
                    icon={<Sparkles className="h-4 w-4" />}
                    links={FOOTER_WELLNESS_LINKS}
                  />
                </AnimatedReveal>
              </div>

              {/* Column 4: Clinic & Contact + Timings */}
              <AnimatedReveal
                delay={0.2}
                yOffset={16}
                amount={0.08}
                className="xl:col-span-4 xl:pt-2"
              >
                <FooterContact />
              </AnimatedReveal>
            </div>

            <AnimatedReveal delay={0.24} yOffset={10} amount={0.05}>
              <FooterBottomBar />
            </AnimatedReveal>
          </Container>
        </div>
      </div>
    </footer>
  );
}
