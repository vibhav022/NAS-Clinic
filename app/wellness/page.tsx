import type { Metadata } from "next";
import { CheckCircle, Heart, Leaf, Video } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { THEME_CONFIG } from "@/config/theme";

export const metadata: Metadata = {
  title: "NAS Women's Wellness | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Integrative women's wellness programs at NAS Clinic — online thyroid care, PCOS & hormonal consultations, therapeutic yoga, and restorative nutrition.",
};

const PROGRAMS = [
  {
    icon: Leaf,
    title: "Online Thyroid Wellness Program",
    description:
      "Root-cause homoeopathic management paired with endocrine-friendly nutrition and guided periodic reviews.",
  },
  {
    icon: Heart,
    title: "Women's Hormonal Consultations",
    description:
      "Holistic resolution for PCOS, irregular cycles, postpartum recovery, and perimenopause transitions.",
  },
  {
    icon: CheckCircle,
    title: "Therapeutic Yoga & Restorative Nutrition",
    description:
      "Personalised meal protocols and stress-reducing somatic movements designed to restore metabolic balance.",
  },
];

const WELLNESS_FAQS = [
  {
    id: "wellness-1",
    question: "Can I join the Women's Wellness programs completely online?",
    answer:
      "Yes. All wellness programs, including the Online Thyroid Wellness Program and hormonal consultations, are available via structured video consultations with Dr. Alfia.",
  },
  {
    id: "wellness-2",
    question: "How are the nutrition and lifestyle plans tailored?",
    answer:
      "Plans are designed around your lab reports, daily routine, cultural food preferences, and constitutional profile — never rigid crash diets.",
  },
  {
    id: "wellness-3",
    question: "Do I need recent blood work before my first session?",
    answer:
      "If you have recent thyroid or hormonal panels (within the last 3 months), please share them during booking. Otherwise, Dr. Alfia will advise what tests are helpful.",
  },
];

export default function WellnessPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Wellness" }]} />
        <PageHero
          variant="beige"
          label="NAS Women's Wellness"
          title={
            <>
              Wellness Beyond{" "}
              <span className="italic font-normal">the Surface.</span>
            </>
          }
          subtitle="Women's physiological well-being demands nuanced, continuous care. Explore integrative programs for thyroid balance, hormonal health, and restorative living."
          actions={
            <>
              <PrimaryButton href="/book-appointment" size="md">
                Book Wellness Consultation
              </PrimaryButton>
              <SecondaryButton href="/online-consultation" size="md">
                How Online Care Works
              </SecondaryButton>
            </>
          }
        />
      </div>

      {/* Programs Section */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="mb-12 max-w-2xl">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Signature Programs</SectionLabel>
            </AnimatedReveal>
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2">
                Integrative Care for{" "}
                <span className="italic font-normal">Every Life Stage.</span>
              </EditorialHeading>
            </AnimatedReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROGRAMS.map((program, idx) => (
              <AnimatedReveal
                key={program.title}
                delay={THEME_CONFIG.motion.staggerDelay * idx}
              >
                <div className="flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-8">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                    <program.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mb-3 font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[var(--color-navy)]">
                    {program.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
                    {program.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Online Program Explainer */}
      <section className="w-full bg-[var(--color-surface-low)] py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionLabel className="mb-3">Remote Continuity</SectionLabel>
              <EditorialHeading as="h2" className="mb-4">
                Guided Online{" "}
                <span className="italic font-normal">Wellness Support.</span>
              </EditorialHeading>
              <p className="text-[16px] leading-relaxed text-[var(--color-muted)]">
                Consistent follow-up is the cornerstone of hormonal and thyroid
                recovery. Our online wellness track pairs video consultations
                with Dr. Alfia, tailored homoeopathic prescriptions couriered to
                your doorstep, and practical nutrition &amp; lifestyle check-ins.
              </p>
            </div>
            <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
              <div className="mb-4 flex items-center gap-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-teal-dark)]">
                <Video aria-hidden="true" className="h-4 w-4" />
                <span>Available Across India &amp; Globally</span>
              </div>
              <PrimaryButton href="/book-appointment?mode=online" size="md">
                Start Online Program
              </PrimaryButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Wellness FAQs */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <SectionLabel className="mb-3">Questions &amp; Answers</SectionLabel>
              <EditorialHeading as="h2">
                Wellness{" "}
                <span className="italic font-normal">FAQs.</span>
              </EditorialHeading>
            </div>
            <Accordion items={WELLNESS_FAQS} />
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
