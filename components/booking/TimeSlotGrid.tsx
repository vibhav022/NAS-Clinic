"use client";

import { Clock, Sun, Sunset } from "lucide-react";
import type { TimeSlot } from "@/lib/bookingSlots";
import { cn } from "@/lib/utils";

interface TimeSlotGridProps {
  slots: TimeSlot[];
  selectedSlot: string;
  onSelectSlot: (slotLabel: string) => void;
  error?: string;
}

export function TimeSlotGrid({
  slots,
  selectedSlot,
  onSelectSlot,
  error,
}: TimeSlotGridProps) {
  const morningSlots = slots.filter((s) => s.period === "morning");
  const eveningSlots = slots.filter((s) => s.period === "evening");
  const openCount = slots.filter((s) => s.available).length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[var(--color-teal)]" />
          <span className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
            Available Slots
          </span>
        </div>
        <span className="rounded-full bg-[var(--color-clinical-blue)] px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
          {openCount} {openCount === 1 ? "slot" : "slots"} open
        </span>
      </div>

      {slots.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6 text-center text-[13px] text-[var(--color-muted)]">
          No slots available for this date. Please select another day.
        </div>
      ) : (
        <div className="space-y-4">
          {/* Morning Section */}
          {morningSlots.length > 0 && (
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                Morning Session
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                role="radiogroup"
                aria-label="Morning time slots"
              >
                {morningSlots.map((slot) => {
                  const isSelected = selectedSlot === slot.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={!slot.available}
                      onClick={() => onSelectSlot(slot.label)}
                      className={cn(
                        "flex items-center justify-center rounded-xl border py-2.5 px-3 text-[13px] font-semibold transition-all duration-200 select-none",
                        !slot.available
                          ? "cursor-not-allowed border-transparent bg-[var(--color-surface-container)]/60 text-[var(--color-outline)]/60 line-through"
                          : isSelected
                            ? "border-[var(--color-teal)] bg-[var(--color-teal)] text-white shadow-sm shadow-[var(--color-teal)]/25 scale-[1.02]"
                            : "border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] hover:border-[var(--color-teal)]/50 hover:bg-[var(--color-surface-low)]"
                      )}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Evening Section */}
          {eveningSlots.length > 0 && (
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                <Sunset className="h-3.5 w-3.5 text-indigo-500" />
                Evening Session
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                role="radiogroup"
                aria-label="Evening time slots"
              >
                {eveningSlots.map((slot) => {
                  const isSelected = selectedSlot === slot.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={!slot.available}
                      onClick={() => onSelectSlot(slot.label)}
                      className={cn(
                        "flex items-center justify-center rounded-xl border py-2.5 px-3 text-[13px] font-semibold transition-all duration-200 select-none",
                        !slot.available
                          ? "cursor-not-allowed border-transparent bg-[var(--color-surface-container)]/60 text-[var(--color-outline)]/60 line-through"
                          : isSelected
                            ? "border-[var(--color-teal)] bg-[var(--color-teal)] text-white shadow-sm shadow-[var(--color-teal)]/25 scale-[1.02]"
                            : "border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] hover:border-[var(--color-teal)]/50 hover:bg-[var(--color-surface-low)]"
                      )}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
