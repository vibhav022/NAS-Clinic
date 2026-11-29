"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DayInfo } from "@/lib/bookingSlots";
import { cn } from "@/lib/utils";

interface DateStripPickerProps {
  days: DayInfo[];
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
}

export function DateStripPicker({
  days,
  selectedDate,
  onSelectDate,
}: DateStripPickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    if (scrollRef.current) {
      const amount = direction === "left" ? -240 : 240;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  }

  // Get active month and year display from selected date or first day
  const activeDay = days.find((d) => d.dateStr === selectedDate) ?? days[0];
  const monthYearLabel = activeDay
    ? `${activeDay.monthName} ${activeDay.year}`
    : "";

  return (
    <div className="space-y-3">
      {/* Header with Title and Month Navigation */}
      <div className="flex items-center justify-between">
        <label className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
          Select Date
        </label>
        <div className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-muted)]">
            {monthYearLabel}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll dates left"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] transition-colors hover:bg-[var(--color-surface-container)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll dates right"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] transition-colors hover:bg-[var(--color-surface-container)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Day Pills Strip */}
      <div
        ref={scrollRef}
        className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth"
        role="radiogroup"
        aria-label="Select appointment date"
      >
        {days.map((day) => {
          const isSelected = day.dateStr === selectedDate;
          return (
            <button
              key={day.dateStr}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectDate(day.dateStr)}
              className={cn(
                "relative flex h-[82px] min-w-[68px] flex-col items-center justify-center rounded-2xl border px-3 py-2 transition-all duration-200 select-none",
                isSelected
                  ? "border-[var(--color-teal)] bg-gradient-to-b from-[var(--color-teal)] to-[var(--color-teal-dark)] text-white shadow-md shadow-[var(--color-teal)]/25 scale-[1.03]"
                  : "border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] hover:border-[var(--color-teal)]/50 hover:bg-[var(--color-surface-low)]"
              )}
            >
              <span
                className={cn(
                  "font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-wide",
                  isSelected ? "text-white/90" : "text-[var(--color-muted)]"
                )}
              >
                {day.dayName}
              </span>
              <span
                className={cn(
                  "font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-tight",
                  isSelected ? "text-white" : "text-[var(--color-navy)]"
                )}
              >
                {day.dayNum}
              </span>

              {/* Today dot indicator */}
              {day.isToday && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 h-1.5 w-1.5 rounded-full",
                    isSelected ? "bg-white" : "bg-[var(--color-teal)]"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
