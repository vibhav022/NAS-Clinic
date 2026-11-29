import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface ImageWrapperProps extends Omit<ImageProps, "className"> {
  aspectRatio?: "4/5" | "3/4" | "16/10" | "square";
  containerClassName?: string;
  imageClassName?: string;
  overlayGradient?: boolean;
}

const ASPECT_CLASSES: Record<
  NonNullable<ImageWrapperProps["aspectRatio"]>,
  string
> = {
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "16/10": "aspect-[16/10]",
  square: "aspect-square",
};

export function ImageWrapper({
  aspectRatio = "4/5",
  containerClassName,
  imageClassName,
  overlayGradient = false,
  alt,
  ...imageProps
}: ImageWrapperProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-[var(--color-surface-container)]",
        ASPECT_CLASSES[aspectRatio],
        containerClassName
      )}
    >
      <Image
        alt={alt}
        className={cn("object-cover", imageClassName)}
        {...imageProps}
      />
      {overlayGradient ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-navy-deep)]/25 via-transparent to-transparent"
        />
      ) : null}
    </div>
  );
}
