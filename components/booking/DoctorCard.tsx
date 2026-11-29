import Image from "next/image";
import { MapPin, ShieldCheck, Star } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

interface DoctorCardProps {
  mode: "in-clinic" | "online";
}

export function DoctorCard({ mode }: DoctorCardProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Doctor Avatar */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--color-teal)]/30 bg-gradient-to-br from-[var(--color-clinical-blue)] to-[var(--color-surface-container)] shadow-inner">
          <Image
            src="/images/dr-alfia-portrait.webp"
            alt={CLINIC_CONFIG.doctor.name}
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        </div>

        {/* Doctor Info */}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[var(--color-navy)]">
              {CLINIC_CONFIG.doctor.name}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-clinical-blue)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </span>
          </div>
          <p className="text-[12px] text-[var(--color-muted)]">
            {CLINIC_CONFIG.doctor.role} &middot; {CLINIC_CONFIG.doctor.credentials}
          </p>

          <div className="mt-1 flex items-center gap-3 text-[12px] text-[var(--color-charcoal)]">
            <span className="flex items-center gap-1 font-semibold text-[var(--color-navy)]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              4.9
            </span>
            <span className="text-[var(--color-border-hairline)]">&middot;</span>
            <span className="flex items-center gap-1 text-[var(--color-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--color-teal)]" />
              {mode === "online"
                ? "Video Consultation"
                : CLINIC_CONFIG.location.shortAddress}
            </span>
          </div>
        </div>
      </div>

      <div className="hidden sm:block text-right">
        <span className="inline-block rounded-xl border border-[var(--color-teal)]/20 bg-[var(--color-clinical-blue)]/30 px-3 py-1.5 text-[12px] font-semibold text-[var(--color-teal-dark)]">
          {mode === "online" ? "Virtual Video Room" : "Sanctuary In-Person"}
        </span>
      </div>
    </div>
  );
}
