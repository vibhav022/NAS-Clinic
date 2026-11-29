import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Privacy Policy | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "How NAS Homoeopathy & Aesthetic Clinic handles appointment requests, contact enquiries, and visitor privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} />
        <PageHero
          variant="beige"
          label="Legal"
          title="Privacy Policy"
          subtitle="How we collect, use, and protect the information you share when booking a consultation or contacting NAS Clinic."
        />
      </div>

      <section className="w-full bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-relaxed text-[var(--color-charcoal)]">
            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                1. Information We Collect
              </h2>
              <p className="text-[var(--color-muted)]">
                When you submit an appointment request or contact enquiry on
                this website, we collect your name, phone number, email address,
                preferred consultation mode/date, and any brief notes you choose
                to provide.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                2. How We Use Your Information
              </h2>
              <p className="text-[var(--color-muted)]">
                Your details are used strictly by{" "}
                {CLINIC_CONFIG.brand.name} to schedule, confirm, and coordinate
                your requested consultation or respond to your enquiry. We do
                not sell or rent patient contact information to third parties.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                3. Data Minimisation &amp; Clinical Records
              </h2>
              <p className="text-[var(--color-muted)]">
                We ask that visitors avoid submitting sensitive diagnostic
                reports through public web forms. Detailed medical case-taking
                is conducted directly with {CLINIC_CONFIG.doctor.name} during
                your scheduled consultation.
              </p>
            </div>

            <div>
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] text-[var(--color-navy)]">
                4. Contact for Privacy Requests
              </h2>
              <p className="text-[var(--color-muted)]">
                To request updates or deletion of your enquiry or booking
                contact details, please email{" "}
                <a
                  href={CLINIC_CONFIG.contact.emailHref}
                  className="text-[var(--color-teal-dark)] underline underline-offset-2"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>{" "}
                or call {CLINIC_CONFIG.contact.phoneDisplay}.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
