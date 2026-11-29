import { Mail, MapPin, Phone } from "lucide-react";
import { FooterClinicTimings } from "@/components/layout/footer/FooterClinicTimings";
import { CLINIC_CONFIG } from "@/config/clinic";

export function FooterContact() {
  return (
    <div className="flex flex-col">
      <span aria-hidden="true" className="mb-2.5 text-[#24B8B5]">
        <MapPin className="h-4 w-4" />
      </span>

      <h3 className="mb-4 font-[family-name:var(--font-manrope)] text-[15px] font-semibold tracking-wide text-white">
        Clinic &amp; Contact
      </h3>

      <div className="space-y-3.5 text-[13px] text-white/80">
        <a
          href={CLINIC_CONFIG.location.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open clinic location in Google Maps"
          className="group flex items-start gap-3 rounded-md py-0.5 transition-colors duration-200 hover:text-[var(--color-clinical-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <MapPin
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-clinical-blue)] transition-colors group-hover:text-[#24B8B5]"
          />
          <span className="leading-relaxed">
            <span className="block">{CLINIC_CONFIG.location.fullAddress}</span>
            <span className="mt-0.5 block text-[12px] text-white/55 group-hover:text-white/75">
              {CLINIC_CONFIG.location.landmark}
            </span>
          </span>
        </a>

        <a
          href={CLINIC_CONFIG.contact.phoneHref}
          aria-label={`Call ${CLINIC_CONFIG.contact.phoneDisplay}`}
          className="group flex items-center gap-3 rounded-md py-1 transition-colors duration-200 hover:text-[var(--color-clinical-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <Phone
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--color-clinical-blue)] transition-colors group-hover:text-[#24B8B5]"
          />
          <span>{CLINIC_CONFIG.contact.phoneDisplay}</span>
        </a>

        <a
          href={CLINIC_CONFIG.contact.emailHref}
          aria-label={`Email ${CLINIC_CONFIG.contact.email}`}
          className="group flex items-center gap-3 rounded-md py-1 transition-colors duration-200 hover:text-[var(--color-clinical-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <Mail
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--color-clinical-blue)] transition-colors group-hover:text-[#24B8B5]"
          />
          <span className="break-all">{CLINIC_CONFIG.contact.email}</span>
        </a>
      </div>

      <FooterClinicTimings />
    </div>
  );
}
