import { cn } from "@/lib/utils";

interface LoadingStateProps {
  label?: string;
  className?: string;
}

export function LoadingState({
  label = "Loading...",
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center gap-3 rounded-xl border border-[var(--color-border-hairline)] bg-white/80 px-6 py-8 text-[14px] text-[var(--color-muted)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-clinical-blue)] border-t-[var(--color-teal)]"
      />
      <span>{label}</span>
    </div>
  );
}
