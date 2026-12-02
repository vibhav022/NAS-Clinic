"use client";

import { useEffect, useState } from "react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { fetchPublicGallery, type GalleryItemRecord } from "@/services";

const FALLBACK_GALLERY_ITEMS = [
  {
    id: "reception",
    label: "Arrival",
    title: "Serene Clinic Reception & Lounge",
    colSpan: "md:col-span-8",
  },
  {
    id: "consultation",
    label: "Consultation",
    title: "Doctor's Private Chamber",
    colSpan: "md:col-span-4",
  },
  {
    id: "aesthetic",
    label: "Therapy",
    title: "Advanced Aesthetic Suite",
    colSpan: "md:col-span-4",
  },
  {
    id: "diagnostic",
    label: "Diagnostics",
    title: "Clinical Skin & Aesthetics Diagnostic Center",
    colSpan: "md:col-span-8",
  },
];

const PLACEHOLDER_GRADIENTS = [
  "from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/30",
  "from-[var(--color-clinical-blue)]/30 to-[var(--color-surface-low)]",
  "from-[var(--color-surface-container)] to-[var(--color-warm-beige)]",
  "from-[var(--color-clinical-blue)]/20 to-[var(--color-surface-low)]",
];

function getBentoSpan(index: number): string {
  const pos = index % 4;
  return pos === 0 || pos === 3 ? "md:col-span-8" : "md:col-span-4";
}

export function GallerySection({
  showExploreLink = true,
  showHeader = true,
}: {
  showExploreLink?: boolean;
  showHeader?: boolean;
}) {
  const [liveItems, setLiveItems] = useState<GalleryItemRecord[] | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicGallery()
      .then((res) => {
        if (active) setLiveItems(res.data.items);
      })
      .catch(() => {
        if (active) setLiveItems([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const hasLivePhotos = liveItems !== null && liveItems.length > 0;

  return (
    <section
      aria-labelledby={showHeader ? "gallery-heading" : undefined}
      aria-label={showHeader ? undefined : "Clinic gallery"}
      className="w-full bg-[var(--color-surface-ivory)] py-20"
    >
      <Container>
        {showHeader ? (
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel className="mb-3">Sanctuary</SectionLabel>
              <EditorialHeading as="h2" id="gallery-heading">
                The Clinic{" "}
                <span className="italic font-normal">Environment.</span>
              </EditorialHeading>
            </div>
            {showExploreLink ? (
              <TextLink href="/gallery">Explore Our Clinic</TextLink>
            ) : null}
          </div>
        ) : null}

        {hasLivePhotos ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {liveItems.map((item, index) => (
              <AnimatedReveal key={item._id} className={getBentoSpan(index)}>
                <div className="group relative h-72 overflow-hidden rounded-2xl bg-[var(--color-surface-container)] shadow-sm lg:h-96">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[var(--color-navy-deep)]/65 via-transparent to-transparent p-6"
                  >
                    <div>
                      <span className="mb-1 block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-clinical-blue)]">
                        {item.label}
                      </span>
                      <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {FALLBACK_GALLERY_ITEMS.map((item, index) => (
              <AnimatedReveal key={item.id} className={item.colSpan}>
                <div className="group relative h-72 overflow-hidden rounded-2xl bg-[var(--color-surface-container)] shadow-sm lg:h-96">
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${PLACEHOLDER_GRADIENTS[index]} transition-transform duration-500 group-hover:scale-105`}
                  >
                    <p className="p-8 text-center font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      {item.title} Photo Placeholder
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[var(--color-navy-deep)]/55 via-transparent to-transparent p-6"
                  >
                    <div>
                      <span className="mb-1 block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-clinical-blue)]">
                        {item.label}
                      </span>
                      <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
