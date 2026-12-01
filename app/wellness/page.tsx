import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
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
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ExpandablePoster } from "@/components/sections/ExpandablePoster";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import {
  GROUP_YOGA_PLANS,
  PRIVATE_YOGA_PLANS,
  SHOW_LAUNCH_OFFER_PRICES,
  WELLNESS_INSTAGRAM,
  type WellnessPlan,
} from "@/data/wellnessPlans";

export const metadata: Metadata = {
  title: "Thyroid Wellness Programme | NAS Women's Wellness",
  description:
    "Personalised consultations, nutrition guidance, live online yoga and regular follow-up with NAS Women's Wellness at NAS Clinic.",
};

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

function PlanCard({ plan }: { plan: WellnessPlan }) {
  const planEnquiryUrl = CLINIC_CONFIG.getWhatsAppUrl(
    `Hello NAS Women's Wellness, I would like to enquire about the ${plan.name} (${plan.duration}, ${plan.sessions}) under the Thyroid Wellness Programme.`
  );

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#6B182E]/15 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6B182E]/35 hover:shadow-[0_14px_32px_rgba(107,24,46,0.08)] sm:p-7">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#F8ECEF] px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[#6B182E]">
            {plan.duration}
          </span>
          <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-teal-dark)]">
            {plan.sessions}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium leading-snug text-[var(--color-navy-deep)]">
          {plan.name}
        </h3>

        <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-muted)]">
          {plan.summary}
        </p>

        {/* Pricing */}
        <div className="mt-5 rounded-xl border border-[#6B182E]/10 bg-[var(--color-surface-ivory)] p-4">
          {SHOW_LAUNCH_OFFER_PRICES ? (
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <span className="block font-[family-name:var(--font-manrope)] text-[10px] font-bold uppercase tracking-wider text-[#6B182E]">
                  Launch Offer
                </span>
                <span className="font-[family-name:var(--font-playfair)] text-[28px] font-semibold text-[var(--color-navy-deep)]">
                  {plan.launchPrice}
                </span>
              </div>
              <div className="text-right">
                <span className="block font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  Regular Price
                </span>
                <span className="text-[15px] text-[var(--color-muted)] line-through">
                  {plan.regularPrice}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
                Programme Fee
              </span>
              <span className="font-[family-name:var(--font-playfair)] text-[28px] font-semibold text-[var(--color-navy-deep)]">
                {plan.regularPrice}
              </span>
            </div>
          )}
        </div>

        <ul className="mt-5 space-y-2.5">
          {plan.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[var(--color-charcoal)]"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#6B182E]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[var(--color-border-hairline)] pt-5">
        <a
          href={planEnquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#6B182E]/25 bg-[#F8ECEF]/60 px-4 py-2.5 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[#6B182E] transition-colors hover:bg-[#6B182E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B182E]"
        >
          <WhatsAppIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Enquire about this plan</span>
        </a>
      </div>
    </article>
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
                Thyroid Wellness{" "}
                <span className="italic font-normal text-[#6B182E]">
                  Programme
                </span>
              </EditorialHeading>

              <p className="mx-auto mb-6 max-w-2xl text-[16px] leading-relaxed text-[var(--color-muted)] sm:text-[18px]">
                Personalised consultations, nutrition guidance, live online yoga
                and regular follow-up with NAS Women&apos;s Wellness.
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
          <div className="mt-12 grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#6B182E]/15 bg-[var(--color-surface-ivory)] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2.5 text-[#6B182E]">
                Who We Help
              </SectionLabel>
              <EditorialHeading as="h3" className="mb-4">
                Support Across{" "}
                <span className="italic font-normal text-[#6B182E]">
                  Thyroid, PCOS &amp; Weight Management.
                </span>
              </EditorialHeading>
              <p className="mb-6 text-[15px] leading-relaxed text-[var(--color-muted)]">
                At NAS Women&apos;s Wellness, we support women through a
                holistic approach combining homeopathy, nutrition, exercise, and
                yoga.
              </p>

              <div className="mb-7 space-y-3">
                {[
                  {
                    title: "Thyroid",
                    desc: "Support for fatigue, weight changes, low energy, and hormonal balance.",
                  },
                  {
                    title: "PCOS",
                    desc: "Structured care for irregular cycles, acne, and hormonal wellness.",
                  },
                  {
                    title: "Weight Management",
                    desc: "Sustainable, dietitian-guided approach to healthy weight and vitality.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#6B182E]/12 bg-white p-4"
                  >
                    <h4 className="font-[family-name:var(--font-manrope)] text-[14.5px] font-bold text-[var(--color-navy-deep)]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[13.5px] text-[var(--color-muted)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <PrimaryButton
                href={BOOKING_WELLNESS_HREF}
                size="md"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Wellness Consultation
              </PrimaryButton>
            </div>

            <div className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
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
          <div className="mb-12 max-w-2xl">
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

          <div className="space-y-12">
            {/* Group 1: Live Group Yoga */}
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#6B182E]/15 pb-3">
                <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
                  Live Group Yoga Plans
                </h3>
                <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-wider text-[#6B182E]">
                  3 Sessions / Week &middot; 12 / Month
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {GROUP_YOGA_PLANS.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            </div>

            {/* Group 2: Private One-to-One Yoga */}
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#6B182E]/15 pb-3">
                <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
                  Private One-to-One Yoga Plans
                </h3>
                <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-wider text-[#6B182E]">
                  Individualised 1-to-1 Guidance
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {PRIVATE_YOGA_PLANS.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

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

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <PrimaryButton
                  href={BOOKING_WELLNESS_HREF}
                  size="lg"
                  className="w-full justify-between sm:w-auto"
                >
                  Book a Wellness Consultation
                </PrimaryButton>
                <SecondaryButton
                  href={generalWhatsappUrl}
                  external
                  size="md"
                  leftIcon={
                    <WhatsAppIcon
                      aria-hidden="true"
                      gradient
                      className="h-4 w-4"
                    />
                  }
                  className="w-full justify-center sm:w-auto"
                >
                  Ask About Yoga Timings
                </SecondaryButton>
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
                  &ldquo;Living with thyroid concerns can affect your energy,
                  mood, skin, hair, and daily rhythm. This programme brings
                  together personalised homeopathic care, nutrition guidance,
                  guided yoga, and steady weekly check-ins so you feel supported
                  throughout your routine.&rdquo;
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
