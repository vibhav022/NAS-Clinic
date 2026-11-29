import { Mail, Phone } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";

const FAQ_ITEMS = [
  {
    id: "booking",
    question: "How can I book a consultation?",
    answer:
      "You can easily book through our online appointment portal, send a message to our clinical WhatsApp line (+91 9361973647), or call our front desk directly during working hours (Monday to Saturday, 9:30 AM to 7:30 PM).",
  },
  {
    id: "online",
    question: "Do you offer online consultations?",
    answer:
      "Yes. Dr. Alfia conducts dedicated virtual video consultations for patients across India and worldwide. Prescriptions and customised homoeopathic medicines are carefully packaged and couriered directly to your doorstep.",
  },
  {
    id: "first-visit",
    question: "What should I expect during my first homoeopathic appointment?",
    answer:
      "Initial consultations last approximately 45 to 60 minutes. We explore your primary concerns, medical timeline, family predispositions, thermal sensitivity, sleep patterns, and emotional stressors to synthesize your exact constitutional remedy.",
  },
  {
    id: "skin-type",
    question: "How do I choose the right aesthetic treatment for my skin type?",
    answer:
      "You do not need to self-diagnose. Every aesthetic procedure at NAS Clinic begins with a thorough dermoscopic analysis by Dr. Alfia, ensuring the chosen treatment (such as a HydraFacial, enzymatic peel, or barrier restoration) matches your skin's moisture barrier tolerance.",
  },
  {
    id: "wellness",
    question: "How can I join the NAS Women's Thyroid & Wellness program?",
    answer:
      "Select 'NAS Women's Wellness' on our booking form or text our team. We begin with a complete review of your recent blood work, followed by an individualised schedule combining homoeopathic regulation, dietary modifications, and therapeutic lifestyle guidance.",
  },
];

export function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-[var(--color-surface-low)] py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — Contact Prompt */}
          <div className="flex flex-col justify-start lg:col-span-5">
            <SectionLabel className="mb-3">Clarity &amp; Support</SectionLabel>
            <EditorialHeading as="h2" id="faq-heading" className="mb-8">
              We&apos;re Here <br />
              <span className="italic font-normal">to Help.</span>
            </EditorialHeading>

            <div className="space-y-4">
              <a
                href={CLINIC_CONFIG.contact.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm transition-colors hover:bg-[var(--color-surface-container)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-outline)]">
                    Direct Line
                  </span>
                  <span className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                    {CLINIC_CONFIG.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={CLINIC_CONFIG.contact.emailHref}
                className="flex items-center gap-4 rounded-xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm transition-colors hover:bg-[var(--color-surface-container)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-outline)]">
                    Clinical Enquiries
                  </span>
                  <span className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                    {CLINIC_CONFIG.contact.email}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right — FAQ Accordion */}
          <div className="lg:col-span-7">
            <Accordion items={FAQ_ITEMS} />
          </div>
        </div>
      </Container>
    </section>
  );
}
