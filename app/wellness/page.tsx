import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  Calendar,
  ClipboardList,
  Clock,
  HeartHandshake,
  MessageCircle,
  Sparkles,
  Stethoscope,
  Utensils,
  Video,
} from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { DynamicInfoGrid } from "@/components/sections/DynamicInfoGrid";
import { ExpandablePoster } from "@/components/sections/ExpandablePoster";
import { WellnessPlanComparison } from "@/components/sections/WellnessPlanComparison";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { WELLNESS_INSTAGRAM } from "@/data/wellnessPlans";
import {
  formatServicePrice,
  getPublishedServicesByDestination,
} from "@/lib/server/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Women's Wellness & Online Consultations",
  description:
    "Explore personalised women's wellness consultations, hormonal health guidance and online consultation options through NAS Women's Wellness.",
  path: "/wellness",
  image: "/images/wellness-program-360.webp",
  imageAlt: "NAS Women's Wellness 360-degree programme",
});

const BOOKING_WELLNESS_HREF = "/book-appointment?service=wellness&mode=online";

const INCLUDED_BLOCKS = [
  {
    icon: Stethoscope,
    title: "Consultation and care",
    description:
      "Personalised homeopathic consultation, medicines where prescribed by the clinic, delivery and courier charges included, and lab test guidance.",
  },
  {
    icon: Utensils,
    title: "Nutrition",
    description:
      "One-to-one dietitian consultation, personalised diet chart, diet tracking and weekly follow-ups tailored to your daily routine.",
  },
  {
    icon: Video,
    title: "Yoga",
    description:
      "Live online group sessions or private one-to-one sessions, depending on the plan you select.",
  },
  {
    icon: HeartHandshake,
    title: "Ongoing support",
    description:
      "Daily WhatsApp support and structured progress monitoring to help you stay consistent.",
  },
];

const JOIN_STEPS = [
  {
    step: "01",
    title: "Register and book a consultation",
    description:
      "Choose your preferred online slot and share your basic details to schedule your first consultation.",
  },
  {
    step: "02",
    title: "Complete a diet assessment and receive your plan",
    description:
      "Meet with the doctor and dietitian, receive lab test guidance if needed, and get your personalised diet and care plan.",
  },
  {
    step: "03",
    title: "Start yoga and follow the plan",
    description:
      "Begin your live online group or private yoga sessions alongside prescribed homeopathic medicines couriered to you.",
  },
  {
    step: "04",
    title: "Check in weekly and share progress",
    description:
      "Stay connected with weekly diet follow-ups, daily WhatsApp support, and regular progress reviews.",
  },
];

const WELLNESS_FAQS = [
  {
    id: "wellness-inclusions",
    question: "What is included in the Thyroid Wellness Programme?",
    answer:
      "Every plan includes personalised homeopathic consultation, homeopathic medicines where prescribed by the clinic with delivery and courier charges included, one-to-one dietitian consultation, a personalised diet chart, weekly diet follow-ups, daily WhatsApp support, lab test guidance, and live online yoga sessions (group or private depending on your plan). Lab test fees themselves are not included.",
  },
  {
    id: "wellness-missed-sessions",
    question: "What happens if I miss a live online yoga session?",
    answer:
      "Live attendance is encouraged so our instructors can guide your posture and breathing in real time. However, if you ever miss a session, recordings can be requested so you can stay on track with your schedule.",
  },
  {
    id: "wellness-upgrade",
    question: "Can three-month participants upgrade to the six-month programme?",
    answer:
      "Yes. Three-month participants who wish to continue their guided routine may enquire with our clinic team about upgrading to the six-month Transformation Program.",
  },
  {
    id: "wellness-online",
    question: "How do consultations and medicine delivery work?",
    answer:
      "All consultations, diet check-ins, and yoga sessions are conducted online. Where homeopathic medicines are prescribed by the clinic, they are packed and couriered directly to your address with courier charges included.",
  },
];

async function WellnessDynamicSection() {
  await connection();
  const items = await getPublishedServicesByDestination("wellness");
  if (items.length === 0) return null;

  const serviceItems = items.filter((i) => i.entryType === "service");
  const infoItems = items.filter((i) => i.entryType === "info");

  return (
    <section className="w-full border-t border-[#6B182E]/10 bg-white py-12 sm:py-16">
      <Container>
        <div className="mb-7 max-w-2xl">
          <SectionLabel className="mb-2 text-[#6B182E]">
            Programme Highlights
          </SectionLabel>
          <EditorialHeading as="h2">
            Additional Care &amp;{" "}
            <span className="italic font-normal">Updates.</span>
          </EditorialHeading>
        </div>

        {serviceItems.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((item) => {
              const priceLabel = formatServicePrice(
                item.priceType,
                item.priceAmount
              );
              return (
                <article
                  key={item._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#6B182E]/15 bg-[var(--color-surface-ivory)] shadow-sm"
                >
                  {item.imageUrl ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#6B182E]/10 bg-white">
                      <Image
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        fill
                        unoptimized={item.imageUrl.startsWith("/api/")}
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-[family-name:var(--font-playfair)] text-[20px] font-medium text-[var(--color-navy-deep)]">
                      {item.title}
                    </h3>
                    {priceLabel && (
                      <p className="mt-1 font-[family-name:var(--font-manrope)] text-[14.5px] font-bold text-[#6B182E]">
                        {priceLabel}
                      </p>
                    )}
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-muted)]">
                      {item.shortDescription}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <DynamicInfoGrid items={infoItems} accentColor="burgundy" />
      </Container>
    </section>
  );
}

export default function WellnessPage() {
  const generalWhatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
    "Hello NAS Women's Wellness, I would like to enquire about the Thyroid Wellness Programme."
  );

  return (
    <>
      {/* 1. HERO */}
      <div className="bg-[var(--color-surface-ivory)]">
        <Breadcrumb items={[{ label: "Wellness" }]} />
        <section className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12">
          {/* Subtle burgundy-rose ambient wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(107,24,46,0.08)_0%,transparent_70%)] blur-2xl"
          />

          <Container className="relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              {/* Square NAS Women's Wellness Logo Lockup */}
              <div className="mb-6 flex justify-center">
                <div className="overflow-hidden rounded-2xl border border-[#6B182E]/15 bg-white p-2 shadow-sm">
                  <Image
                    src="/images/wellness/nas-womens-wellness-logo.jpg"
                    alt="NAS Women's Wellness logo"
                    width={96}
                    height={96}
                    priority
                    className="h-20 w-20 rounded-xl object-contain sm:h-24 sm:w-24"
                  />
                </div>
              </div>

              <SectionLabel className="mb-3 justify-center text-[#6B182E]">
                NAS Women&apos;s Wellness
              </SectionLabel>

              <EditorialHeading
                as="h1"
                size="hero"
                className="mb-5 text-[var(--color-navy-deep)]"
              >
                A Holistic Approach to{" "}
                <span className="italic font-normal text-[#6B182E]">
                  Women&apos;s Wellness
                </span>
              </EditorialHeading>

              <p className="mx-auto mb-4 max-w-2xl text-[16px] leading-relaxed text-[var(--color-muted)] sm:text-[18px]">
                Personalised consultations, nutrition guidance, live online yoga
                and regular follow-up with NAS Women&apos;s Wellness.
              </p>
              <p className="mx-auto mb-6 max-w-2xl text-[13.5px] leading-relaxed text-[var(--color-muted)]">
                Designed to support thyroid health &amp; lifestyle management
                alongside appropriate medical assessment and prescribed care.
              </p>

              {/* Three Short Highlights */}
              <p className="mb-8 font-[family-name:var(--font-manrope)] text-[13px] font-semibold tracking-wide text-[var(--color-navy)] sm:text-[14px]">
                Live online yoga &middot; Weekly diet follow-up &middot; Daily
                WhatsApp support
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                <PrimaryButton
                  href={BOOKING_WELLNESS_HREF}
                  size="lg"
                  leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                  className="w-full justify-between sm:w-auto"
                >
                  Book a Wellness Consultation
                </PrimaryButton>

                <Link
                  href="#compare-plans"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#6B182E]/25 bg-white px-6 py-3 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[#6B182E] transition-colors hover:bg-[#F8ECEF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B182E]"
                >
                  <span>Compare Plans</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </div>

      {/* 2. WHAT'S INCLUDED */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <SectionLabel className="mb-2.5 text-[#6B182E]">
              What&apos;s Included
            </SectionLabel>
            <EditorialHeading as="h2">
              Structured Support for{" "}
              <span className="italic font-normal">Your Routine.</span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED_BLOCKS.map((block, idx) => (
              <AnimatedReveal
                key={block.title}
                delay={THEME_CONFIG.motion.staggerDelay * idx}
              >
                <div className="flex h-full flex-col rounded-2xl border border-[#6B182E]/12 bg-[var(--color-surface-ivory)] p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8ECEF] text-[#6B182E]">
                    <block.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[var(--color-navy-deep)]">
                    {block.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--color-muted)]">
                    {block.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#6B182E]/15 bg-[var(--color-surface-ivory)] p-5 shadow-sm sm:p-7 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2 text-[#6B182E]">
                Who We Help
              </SectionLabel>
              <EditorialHeading as="h3" className="mb-3">
                Support Across{" "}
                <span className="italic font-normal text-[#6B182E]">
                  Thyroid, PCOS &amp; Weight Management.
                </span>
              </EditorialHeading>
              <p className="mb-4 text-[14.5px] leading-relaxed text-[var(--color-muted)]">
                Combining homoeopathy, nutrition, exercise, and yoga to support
                women&apos;s health naturally.
              </p>

              <div className="space-y-2.5">
                {[
                  {
                    title: "Thyroid",
                    desc: "Support for fatigue, weight shifts, and hormonal balance.",
                  },
                  {
                    title: "PCOS",
                    desc: "Care for irregular cycles, acne, and hormonal wellness.",
                  },
                  {
                    title: "Weight Management",
                    desc: "Sustainable, dietitian-guided weight and energy support.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#6B182E]/12 bg-white px-4 py-3"
                  >
                    <h4 className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy-deep)]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[13px] text-[var(--color-muted)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-[300px] lg:col-span-5 lg:max-w-[320px]">
              <ExpandablePoster
                src="/images/wellness/who-we-help-poster.jpg"
                alt="NAS Women's Wellness — Who We Help: Thyroid, PCOS, and Weight Management"
                width={724}
                height={1024}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. COMPARE THE FOUR PLANS */}
      <section
        id="compare-plans"
        className="w-full scroll-mt-24 bg-[var(--color-surface-ivory)] py-14 sm:py-20"
      >
        <Container>
          <div className="mb-8 max-w-2xl sm:mb-10">
            <SectionLabel className="mb-2.5 text-[#6B182E]">
              Compare Plans
            </SectionLabel>
            <EditorialHeading as="h2">
              Choose the Pace That{" "}
              <span className="italic font-normal">Fits Your Life.</span>
            </EditorialHeading>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-muted)]">
              Compare live group yoga and private one-to-one options by duration,
              session count, and fee.
            </p>
          </div>

          <WellnessPlanComparison />
        </Container>
      </section>

      <Suspense fallback={null}>
        <WellnessDynamicSection />
      </Suspense>

      {/* 4. LIVE ONLINE YOGA */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Copy Column */}
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2.5 text-[#6B182E]">
                Live Online Yoga
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-4">
                Guided Movement,{" "}
                <span className="italic font-normal">Live With You.</span>
              </EditorialHeading>
              <p className="mb-6 text-[15.5px] leading-relaxed text-[var(--color-muted)] sm:text-[16px]">
                Group yoga runs three times a week, with 12 sessions per month
                (36 live sessions in the Foundation Program and 72 live sessions
                in the Transformation Program). Private options include 12 or 36
                one-to-one sessions tailored to your comfort and schedule.
              </p>

              <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#6B182E]/12 bg-[var(--color-surface-ivory)] p-4">
                  <div className="mb-1.5 flex items-center gap-2 text-[#6B182E]">
                    <Clock aria-hidden="true" className="h-4 w-4" />
                    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider">
                      Group Schedule
                    </span>
                  </div>
                  <p className="text-[14px] text-[var(--color-navy)]">
                    3 sessions per week &middot; 12 sessions per month.
                  </p>
                </div>

                <div className="rounded-xl border border-[#6B182E]/12 bg-[var(--color-surface-ivory)] p-4">
                  <div className="mb-1.5 flex items-center gap-2 text-[#6B182E]">
                    <Video aria-hidden="true" className="h-4 w-4" />
                    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider">
                      Attendance &amp; Replay
                    </span>
                  </div>
                  <p className="text-[14px] text-[var(--color-navy)]">
                    Live attendance is encouraged and recordings can be
                    requested.
                  </p>
                </div>
              </div>
            </div>

            {/* Portrait Yoga Poster Column — below copy on mobile, beside on desktop */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-[#6B182E]/15 bg-[var(--color-surface-ivory)] p-3 shadow-sm">
                <Image
                  src="/images/wellness/yoga-program-poster.jpg"
                  alt="NAS Women's Wellness Live Online Yoga — 12 Sessions per Month"
                  width={800}
                  height={1067}
                  className="h-auto w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. HOW TO JOIN + DR. ALFIA'S INTRODUCTORY NOTE */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <SectionLabel className="mb-2.5 text-[#6B182E]">
              How to Join
            </SectionLabel>
            <EditorialHeading as="h2">
              Your Journey in{" "}
              <span className="italic font-normal">Four Simple Steps.</span>
            </EditorialHeading>
          </div>

          <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOIN_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#6B182E]/12 bg-white p-6 shadow-sm"
              >
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F8ECEF] font-[family-name:var(--font-manrope)] text-[13px] font-bold text-[#6B182E]">
                  {item.step}
                </span>
                <h3 className="mb-2 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-navy-deep)]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Introductory Note from Dr. Alfia */}
          <div className="rounded-2xl border border-[#6B182E]/15 bg-white p-6 shadow-sm sm:p-10">
            <div className="flex items-start gap-4">
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8ECEF] text-[#6B182E] sm:flex">
                <Sparkles aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B182E]">
                  A Note from Dr. Alfia
                </p>
                <p className="font-[family-name:var(--font-playfair)] text-[19px] leading-relaxed text-[var(--color-navy-deep)] sm:text-[21px]">
                  &ldquo;Managing thyroid health takes steady, personalised
                  care. This programme combines homoeopathy, nutrition, yoga,
                  and weekly check-ins to support your daily routine.&rdquo;
                </p>
                <p className="mt-4 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[var(--color-navy)]">
                  {CLINIC_CONFIG.doctor.name}, {CLINIC_CONFIG.doctor.credentials}
                  <span className="block text-[12px] font-normal text-[var(--color-muted)]">
                    Founder, NAS Women&apos;s Wellness
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-2.5 text-[#6B182E]">
                Programme FAQ
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-4">
                Common{" "}
                <span className="italic font-normal">Questions.</span>
              </EditorialHeading>
              <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
                Clear details on missed sessions, what is included, and
                upgrading from a three-month plan.
              </p>
            </div>
            <div className="lg:col-span-7">
              <Accordion items={WELLNESS_FAQS} />
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL BOOKING & CONTACT CTA */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="rounded-3xl border border-[#6B182E]/15 bg-white p-6 text-center shadow-sm sm:p-12">
            <ClipboardList
              aria-hidden="true"
              className="mx-auto mb-4 h-7 w-7 text-[#6B182E]"
            />
            <SectionLabel className="mb-2 justify-center text-[#6B182E]">
              Begin Today
            </SectionLabel>
            <EditorialHeading as="h2" className="mx-auto mb-3 max-w-xl">
              Ready to Start Your{" "}
              <span className="italic font-normal">Wellness Routine?</span>
            </EditorialHeading>
            <p className="mx-auto mb-7 max-w-xl text-[15px] leading-relaxed text-[var(--color-muted)]">
              Book an online Women&apos;s Wellness consultation or reach us on
              WhatsApp and Instagram.
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <PrimaryButton
                href={BOOKING_WELLNESS_HREF}
                size="lg"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Wellness Consultation
              </PrimaryButton>

              <SecondaryButton
                href={generalWhatsappUrl}
                external
                size="lg"
                leftIcon={
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                }
                className="w-full justify-center sm:w-auto"
              >
                WhatsApp: +91 93619 73647
              </SecondaryButton>
            </div>

            <div className="mt-6 flex justify-center">
              <a
                href={WELLNESS_INSTAGRAM.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[#6B182E] transition-colors hover:bg-[#F8ECEF]/60"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram: {WELLNESS_INSTAGRAM.handle}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
