"use client";

import { useState, type KeyboardEvent } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  GROUP_YOGA_PLANS,
  PRIVATE_YOGA_PLANS,
  type WellnessPlan,
} from "@/data/wellnessPlans";
import { cn } from "@/lib/utils";

type PlanTab = "group" | "private";

const TABS: {
  id: PlanTab;
  desktopLabel: string;
  mobileLabel: string;
}[] = [
  {
    id: "group",
    desktopLabel: "Live Group Yoga",
    mobileLabel: "Group yoga",
  },
  {
    id: "private",
    desktopLabel: "Private One-to-One Yoga",
    mobileLabel: "Private yoga",
  },
];

function formatDurationLabel(duration: string) {
  return duration.toLowerCase();
}

function formatSessionLabel(sessions: string) {
  return sessions
    .replace(/ (Live Group|Private One-to-One) /i, " ")
    .toLowerCase();
}

function PlanComparisonCard({
  plan,
  isSecondary,
}: {
  plan: WellnessPlan;
  isSecondary: boolean;
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const planEnquiryUrl = CLINIC_CONFIG.getWhatsAppUrl(
    `Hello NAS Women's Wellness, I would like to enquire about the ${plan.name} (${plan.duration}, ${plan.sessions}) under the Thyroid Wellness Programme.`
  );

  const detailsId = `plan-details-${plan.id}`;
  const previewHighlights = plan.highlights.slice(0, 2);

  return (
    <article
      className={cn(
        "flex h-full flex-col justify-between rounded-2xl border p-5 shadow-sm transition-shadow duration-200 sm:p-7",
        isSecondary
          ? "border-[#6B182E]/15 bg-gradient-to-b from-[#FBF3F5] to-[#F8EEF1]"
          : "border-[var(--color-border-hairline)] bg-white"
      )}
    >
      <div>
        <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium leading-snug text-[var(--color-navy-deep)] sm:text-[24px]">
          {plan.name}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[var(--color-teal-dark)]">
          <span>{formatDurationLabel(plan.duration)}</span>
          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[var(--color-border-hairline)]"
          />
          <span>{formatSessionLabel(plan.sessions)}</span>
        </div>

        {/* Highlighted Programme Fee */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border-hairline)] bg-[#F5F1EB] px-4 py-3.5 sm:mt-5">
          <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-muted)]">
            Programme fee
          </span>
          <span className="font-[family-name:var(--font-playfair)] text-[26px] font-semibold leading-none text-[var(--color-navy-deep)] sm:text-[28px]">
            {plan.regularPrice}
          </span>
        </div>

        {/* Short Inclusion Preview */}
        <ul className="mt-4 space-y-2 sm:mt-5">
          {previewHighlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[var(--color-charcoal)]"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#6B182E]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Plan Details Disclosure */}
        <div className="mt-4 border-t border-[var(--color-border-hairline)]/80 pt-3">
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={() => setDetailsOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg py-1 text-left font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[#6B182E] transition-colors hover:text-[var(--color-navy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
          >
            <span>Plan details</span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
                detailsOpen && "rotate-180"
              )}
            />
          </button>

          {detailsOpen && (
            <div id={detailsId} className="mt-2.5 space-y-3 pb-1">
              <p className="text-[13.5px] leading-relaxed text-[var(--color-muted)]">
                {plan.summary}
              </p>
              <ul className="space-y-2">
                {plan.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] leading-snug text-[var(--color-charcoal)]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-teal)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-aligned Solid Teal Enquiry Button */}
      <div className="mt-5 pt-1">
        <a
          href={planEnquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0B6665] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#095352] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <WhatsAppIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Enquire about this plan</span>
        </a>
      </div>
    </article>
  );
}

export function WellnessPlanComparison() {
  const [activeTab, setActiveTab] = useState<PlanTab>("group");
  const activePlans =
    activeTab === "group" ? GROUP_YOGA_PLANS : PRIVATE_YOGA_PLANS;

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIndex = (index + 1) % TABS.length;
      setActiveTab(TABS[nextIndex].id);
    }
  }

  return (
    <div>
      {/* Segmented Control */}
      <div
        role="tablist"
        aria-label="Yoga format options"
        className="mb-6 grid grid-cols-2 rounded-full border border-[var(--color-border-hairline)] bg-white p-1 shadow-xs sm:mb-8"
      >
        {TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`wellness-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="wellness-plan-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={cn(
                "cursor-pointer rounded-full px-3 py-2.5 text-center font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)] sm:px-6 sm:py-3 sm:text-[15px]",
                isSelected
                  ? "bg-[#D3EAE7] text-[var(--color-teal-dark)]"
                  : "text-[var(--color-navy-deep)] hover:bg-[var(--color-surface-ivory)]"
              )}
            >
              <span className="sm:hidden">{tab.mobileLabel}</span>
              <span className="hidden sm:inline">{tab.desktopLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Matching Two-Card Grid */}
      <div
        id="wellness-plan-panel"
        role="tabpanel"
        aria-labelledby={`wellness-tab-${activeTab}`}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      >
        {activePlans.map((plan, index) => (
          <PlanComparisonCard
            key={plan.id}
            plan={plan}
            isSecondary={index === 1}
          />
        ))}
      </div>
    </div>
  );
}
