import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ClinicStatusBadge } from "@/components/ui/ClinicStatusBadge";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — R.S. Puram, Coimbatore",
  description:
    "Reach NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore. Call +91 9361973647, email nasclinic.cbe@gmail.com, or send an enquiry online.",
  path: "/contact",
  image: "/images/clinic-building.jpg",
  imageAlt: "NAS Clinic in R.S. Puram, Coimbatore",
});

export default function ContactPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Contact" }]} />
        <PageHero
          variant="beige"
          label="Get In Touch"
          title={
            <>
              We&apos;re Here to{" "}
              <span className="italic font-normal">Listen &amp; Guide.</span>
            </>
          }
          subtitle="Have a question about classical homoeopathy, skin & aesthetic protocols, or online consultations? Reach out to our R.S. Puram clinic."
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Clinic Info */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <SectionLabel className="mb-3">Clinic Sanctuary</SectionLabel>
                <EditorialHeading as="h2" className="mb-4">
                  Visit{" "}
                  <span className="italic font-normal">
                    {CLINIC_CONFIG.location.locality}.
                  </span>
                </EditorialHeading>
                <p className="text-[16px] leading-relaxed text-[var(--color-muted)]">
                  {CLINIC_CONFIG.brand.name} welcomes patients for in-clinic
                  appointments in Coimbatore as well as scheduled video
                  consultations.
                </p>
              </div>

              <div className="space-y-5 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6">
                <div className="flex items-start gap-3.5">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                  />
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={CLINIC_CONFIG.contact.phoneHref}
                      className="text-[15px] text-[var(--color-charcoal)] hover:text-[var(--color-teal)]"
                    >
                      {CLINIC_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                  />
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                      Email
                    </span>
                    <a
                      href={CLINIC_CONFIG.contact.emailHref}
                      className="text-[15px] text-[var(--color-charcoal)] hover:text-[var(--color-teal)]"
                    >
                      {CLINIC_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                  />
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                      Location
                    </span>
                    <p className="text-[15px] text-[var(--color-charcoal)]">
                      {CLINIC_CONFIG.location.fullAddress}
                    </p>
                    <p className="text-[13px] text-[var(--color-muted)]">
                      {CLINIC_CONFIG.location.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                  />
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                      Clinic Hours
                    </span>
                    <p className="text-[15px] text-[var(--color-charcoal)]">
                      {CLINIC_CONFIG.hours.weekdaysDisplay}
                    </p>
                    <p className="text-[15px] text-[var(--color-charcoal)]">
                      {CLINIC_CONFIG.hours.sundayDisplay}
                    </p>
                    <p className="mt-1 text-[13px] italic text-[var(--color-muted)]">
                      {CLINIC_CONFIG.hours.note}
                    </p>
                    <ClinicStatusBadge variant="light" className="mt-3" />
                  </div>
                </div>
              </div>

              {/* Interactive Google Map */}
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-container)] shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <iframe
                    title="NAS Homoeopathy & Aesthetic Clinic Location Map"
                    src={CLINIC_CONFIG.location.mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] bg-white px-4 py-3">
                  <span className="text-[12px] text-[var(--color-muted)]">
                    Landmark: {CLINIC_CONFIG.location.landmark}
                  </span>
                  <a
                    href={CLINIC_CONFIG.location.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-teal)] hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <SectionLabel className="mb-2">Send a Message</SectionLabel>
                <h2 className="font-[family-name:var(--font-playfair)] text-[28px] font-normal text-[var(--color-navy)]">
                  Direct Clinic Enquiry
                </h2>
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
