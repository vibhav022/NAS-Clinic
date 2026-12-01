"use client";

import { useEffect, useState } from "react";
import { fetchPublicClinicStatus, type ClinicStatusData } from "@/services";
import { cn } from "@/lib/utils";

export function ClinicStatusBadge({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [status, setStatus] = useState<ClinicStatusData | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicClinicStatus()
      .then((res) => {
        if (active) setStatus(res.data);
      })
      .catch(() => {
        // Ignore transient errors
      });
    return () => {
      active = false;
    };
  }, []);

  const dotColor =
    status?.isOpen === true
      ? "bg-emerald-500"
      : status?.isOpen === false
        ? "bg-rose-500"
        : "bg-amber-400";

  const labelText = status?.statusLabel ?? "Call to confirm hours.";

  return (
    <div
      className={cn(
        "rounded-xl border px-3.5 py-2.5 text-[12.5px]",
        variant === "dark"
          ? "border-white/15 bg-white/5 text-white/90"
          : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] text-[var(--color-navy)]",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cn("h-2.5 w-2.5 shrink-0 rounded-full", dotColor)}
        />
        <span className="font-[family-name:var(--font-manrope)] font-bold">
          {labelText}
        </span>
      </div>
      {status?.detail ? (
        <p
          className={cn(
            "mt-1 text-[11.5px] leading-snug",
            variant === "dark" ? "text-white/70" : "text-[var(--color-muted)]"
          )}
        >
          {status.detail}
        </p>
      ) : null}
    </div>
  );
}
