import { ImageWrapper } from "@/components/ui/ImageWrapper";
import { TextLink } from "@/components/ui/TextLink";
import type { TreatmentCardData } from "@/types";

interface TreatmentCardProps {
  treatment: TreatmentCardData;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white transition-shadow duration-300 hover:shadow-[var(--shadow-whisper)]">
      <div className="relative">
        <ImageWrapper
          src={treatment.imageSrc}
          alt={treatment.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          aspectRatio="16/10"
          containerClassName="rounded-none"
          imageClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)] backdrop-blur-sm">
          {treatment.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="mb-2.5 font-[family-name:var(--font-playfair)] text-[20px] font-medium leading-[28px] text-[var(--color-navy)]">
            {treatment.title}
          </h3>
          <p className="mb-4 text-[13px] leading-5 text-[var(--color-muted)]">
            {treatment.description}
          </p>
          <ul className="mb-6 space-y-2">
            {treatment.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[13px] text-[var(--color-charcoal)]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[var(--color-border-hairline)] pt-4">
          <TextLink href={treatment.href}>Explore Treatment</TextLink>
        </div>
      </div>
    </article>
  );
}
