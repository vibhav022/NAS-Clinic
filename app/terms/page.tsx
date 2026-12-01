import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Terms & Conditions | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Website terms of use, appointment request terms, and medical information disclaimer for NAS Homoeopathy & Aesthetic Clinic.",
};

export default function TermsPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Terms & Conditions" }]} />
        <PageHero
          variant="beige"
          label="Legal"
          title="Terms & Conditions"
          subtitle="Guidelines governing the use of this website and consultation requests at NAS Homoeopathy & Aesthetic Clinic."
        />
      </div>

      <section className="w-full bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-relaxed text-[var(--color-charcoal)]">
            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                1. Medical Information Disclaimer
              </h2>
              <p className="text-[var(--color-muted)]">
                Content published on this website â€” including treatment
                descriptions, wellness overviews, and journal articles â€” is for
                general informational purposes only and does not constitute a
                medical diagnosis or substitute for an in-person or video
                consultation with a qualified practitioner.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                2. Appointment Requests
              </h2>
              <p className="text-[var(--color-muted)]">
                Submitting an appointment request online generates a booking
                reference and initiates scheduling. Exact consultation timings
                are finalised upon confirmation from our clinic team.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                3. Individual Results
              </h2>
              <p className="text-[var(--color-muted)]">
                Clinical outcomes in homoeopathy, skin & aesthetics, and hair & scalp
                depend on individual constitution, adherence, and clinical
                history. Specific timelines or outcomes cannot be universally
                guaranteed.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                4. Contact
              </h2>
              <p className="text-[var(--color-muted)]">
                Questions regarding these terms may be directed to{" "}
                <a
                  href={CLINIC_CONFIG.contact.emailHref}
                  className="text-[var(--color-teal-dark)] underline underline-offset-2"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>{" "}
                or {CLINIC_CONFIG.location.fullAddress}.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
