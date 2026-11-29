import { Stethoscope } from "lucide-react";
import { GmailIcon } from "@/components/icons/GmailIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BrandMark } from "@/components/layout/BrandMark";
import { CLINIC_CONFIG } from "@/config/clinic";

const SOCIAL_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I would like to know more about your treatments and consultations."
);

export function FooterBrand() {
  return (
    <div className="flex flex-col items-start">
      <BrandMark variant="light" size="large" className="mb-5" />

      <p className="mb-3.5 font-[family-name:var(--font-playfair)] text-[22px] leading-[1.25] tracking-tight text-white sm:text-[24px]">
        Holistic Healing Meets
        <br />
        Modern{" "}
        <span className="italic font-normal text-[#24B8B5]">Aesthetics.</span>
      </p>

      <p className="mb-6 max-w-sm text-[13.5px] leading-relaxed text-white/75">
        Personalised homoeopathy consultations, modern aesthetic treatments and
        holistic wellness care — in-clinic and online.
      </p>

      {/* Doctor Information Panel */}
      <div className="mb-6 flex w-full max-w-sm items-center gap-3.5 rounded-2xl border border-white/12 bg-[#0B3052]/75 px-4 py-3.5 shadow-[0_8px_24px_rgba(4,20,36,0.25)]">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#24B8B5]/35 bg-[var(--color-teal)]/15 text-[var(--color-clinical-blue)]"
        >
          <Stethoscope className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-white">
            {CLINIC_CONFIG.doctor.name}
          </p>
          <p className="text-[12.5px] font-medium text-[var(--color-clinical-blue)]">
            {CLINIC_CONFIG.doctor.credentials}
          </p>
          <p className="mt-0.5 text-[11.5px] text-white/65">
            {CLINIC_CONFIG.doctor.role}
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex items-center gap-3">
        <a
          href={CLINIC_CONFIG.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow ${CLINIC_CONFIG.contact.instagramHandle} on Instagram`}
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-400/50 hover:bg-white/10 hover:shadow-[0_0_16px_rgba(228,64,95,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <InstagramIcon
            aria-hidden="true"
            gradient
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110"
          />
        </a>

        <a
          href={SOCIAL_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with NAS Clinic on WhatsApp"
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 hover:border-green-400/50 hover:bg-white/10 hover:shadow-[0_0_16px_rgba(37,211,102,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <WhatsAppIcon
            aria-hidden="true"
            gradient
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110"
          />
        </a>

        <a
          href={CLINIC_CONFIG.contact.emailHref}
          aria-label={`Email ${CLINIC_CONFIG.contact.email}`}
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/50 hover:bg-white/10 hover:shadow-[0_0_16px_rgba(234,67,53,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <GmailIcon
            aria-hidden="true"
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110"
          />
        </a>
      </div>
    </div>
  );
}
