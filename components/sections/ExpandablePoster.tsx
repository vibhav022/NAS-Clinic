"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface ExpandablePosterProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  trigger?: ReactNode;
  triggerClassName?: string;
}

export function ExpandablePoster({
  src,
  alt,
  width,
  height,
  caption = "Tap to view full size",
  trigger,
  triggerClassName,
}: ExpandablePosterProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      {trigger ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={triggerClassName}
        >
          {trigger}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`${alt} — ${caption}`}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left shadow-[0_12px_36px_rgba(15,143,141,0.18),0_4px_16px_rgba(8,38,66,0.08)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_16px_44px_rgba(15,143,141,0.28),0_6px_20px_rgba(8,38,66,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-full rounded-2xl object-contain"
          />
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close full-size poster"
              className="sticky left-full top-2 z-10 mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-navy)] text-white shadow-md hover:bg-[var(--color-teal-dark)]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="mx-auto h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
