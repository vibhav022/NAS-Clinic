"use client";

import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReminderToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ReminderToggle({ checked, onChange }: ReminderToggleProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
          <Bell className="h-5 w-5" />
        </div>
        <div>
          <span className="block font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
            Send WhatsApp reminder before consultation
          </span>
          <span className="text-[12px] text-[var(--color-muted)]">
            Receive slot details and directions directly on your phone.
          </span>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-teal)]",
          checked ? "bg-[var(--color-teal)]" : "bg-[var(--color-surface-container)]"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out",
            checked ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
}
