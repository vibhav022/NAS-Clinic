import { ImageWrapper } from "@/components/ui/ImageWrapper";
import { TextLink } from "@/components/ui/TextLink";
import type { ProductCardData } from "@/types";

interface ProductCardProps {
  product: ProductCardData;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white transition-shadow duration-300 hover:shadow-[var(--shadow-whisper)]">
      <div className="relative">
        <ImageWrapper
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          aspectRatio="square"
          containerClassName="rounded-none"
          imageClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-sm bg-[var(--color-clinical-blue)] px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--color-navy)]">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="mb-2 font-[family-name:var(--font-playfair)] text-[20px] font-medium leading-[28px] text-[var(--color-navy)]">
            {product.name}
          </h3>
          <p className="mb-5 text-[13px] leading-5 text-[var(--color-muted)]">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] pt-4">
          <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
            {product.brandLabel}
          </span>
          <TextLink href={product.href}>Explore</TextLink>
        </div>
      </div>
    </article>
  );
}
