import { Calendar, Clock } from "lucide-react";
import { ClinicStatusBadge } from "@/components/ui/ClinicStatusBadge";
import { CLINIC_CONFIG } from "@/config/clinic";

export function FooterClinicTimings() {
  const weekdaySlots = CLINIC_CONFIG.hours.weekdays.slots;
  const sundaySlots = CLINIC_CONFIG.hours.sunday.slots;

  return (
    <div className="mt-5 rounded-2xl border border-white/12 bg-[#0B3052]/70 p-4 shadow-[0_6px_20px_rgba(4,20,36,0.2)]">
      <div className="mb-3 flex items-center gap-2.5">
        <Calendar
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#24B8B5]"
        />
        <p className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-white">
          {CLINIC_CONFIG.location.consultationModes}
        </p>
      </div>

      <div className="space-y-2.5 text-[12.5px] leading-relaxed">
        <div className="flex items-start gap-2.5 text-white/80">
          <Clock
            aria-hidden="true"
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-clinical-blue)]/75"
          />
          <div>
            <p className="font-medium text-white/90">
              {CLINIC_CONFIG.hours.weekdays.days}:
            </p>
            {weekdaySlots.map((slot) => (
              <p key={`${slot.from}-${slot.to}`} className="text-white/75">
                {slot.from} – {slot.to}
              </p>
            ))}
          </div>
        </div>

        <div className="pl-6">
          <p className="font-medium text-[#24B8B5]">
            {CLINIC_CONFIG.hours.sunday.days}:
          </p>
          {sundaySlots.map((slot) => (
            <p key={`${slot.from}-${slot.to}`} className="text-[#24B8B5]/90">
              {slot.from} – {slot.to}
            </p>
          ))}
        </div>

        <p className="border-t border-white/10 pt-2 text-[11px] italic text-white/50">
          {CLINIC_CONFIG.hours.note}
        </p>

        <ClinicStatusBadge variant="dark" className="mt-2" />
      </div>
    </div>
  );
}
