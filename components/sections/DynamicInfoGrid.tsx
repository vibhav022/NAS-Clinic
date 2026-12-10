import Image from "next/image";
import type { StoredServiceInfoItem } from "@/lib/server/store";

export function DynamicInfoGrid({
  items,
  accentColor = "teal",
}: {
  items: StoredServiceInfoItem[];
  accentColor?: "teal" | "burgundy";
}) {
  if (items.length === 0) return null;

  const borderClass =
    accentColor === "burgundy"
      ? "border-[#6B182E]/15"
      : "border-[var(--color-border-hairline)]";

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item._id}
          className={`flex flex-col overflow-hidden rounded-2xl border ${borderClass} bg-white shadow-sm`}
        >
          {item.imageUrl ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)]">
              <Image
                src={item.imageUrl}
                alt={item.imageAlt || item.title}
                fill
                unoptimized={item.imageUrl.startsWith("/api/")}
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="p-5 sm:p-6">
            <h3 className="font-[family-name:var(--font-playfair)] text-[20px] font-medium leading-snug text-[var(--color-navy-deep)]">
              {item.title}
            </h3>
            <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-[var(--color-muted)]">
              {item.shortDescription}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
