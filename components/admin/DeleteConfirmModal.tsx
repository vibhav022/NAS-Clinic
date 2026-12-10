"use client";

import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  itemName: string;
  itemTypeLabel: string;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  isOpen,
  itemName,
  itemTypeLabel,
  isDeleting,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !isDeleting) onCancel();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isDeleting, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={() => {
        if (!isDeleting) onCancel();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle aria-hidden="true" className="h-5 w-5" />
            </span>
            <h3
              id="delete-modal-title"
              className="font-[family-name:var(--font-playfair)] text-[20px] font-medium text-[var(--color-navy-deep)]"
            >
              Delete {itemTypeLabel}?
            </h3>
          </div>
          <button
            type="button"
            disabled={isDeleting}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="rounded-lg p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-surface-low)] hover:text-[var(--color-navy)] disabled:opacity-50"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[14.5px] leading-relaxed text-[var(--color-charcoal)]">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-[var(--color-navy-deep)]">
            &ldquo;{itemName}&rdquo;
          </span>
          ? It will be permanently removed from the admin list and from the
          public website.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onCancel}
            className="min-h-[42px] rounded-xl border border-[var(--color-border-hairline)] bg-white px-4 py-2 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-low)] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="min-h-[42px] rounded-xl bg-red-600 px-4 py-2 font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : `Delete ${itemTypeLabel}`}
          </button>
        </div>
      </div>
    </div>
  );
}
