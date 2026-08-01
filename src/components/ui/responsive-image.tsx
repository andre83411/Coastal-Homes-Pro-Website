import Image from "next/image";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";
import type { ImageAsset } from "@/types/business";

export interface ResponsiveImageProps extends HTMLAttributes<HTMLDivElement> {
  asset: ImageAsset;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function ResponsiveImage({
  asset,
  className,
  imageClassName,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  style,
  ...props
}: ResponsiveImageProps) {
  const focalPoint = asset.focalPoint
    ? `${asset.focalPoint.x}% ${asset.focalPoint.y}%`
    : "center";

  return (
    <div
      aria-hidden={asset.decorative || undefined}
      className={cn(
        "relative overflow-hidden rounded-media bg-muted-surface shadow-card",
        className,
      )}
      style={{ aspectRatio: `${asset.width} / ${asset.height}`, ...style }}
      {...props}
    >
      <Image
        alt={asset.alt}
        className={cn("object-cover", imageClassName)}
        fill
        loading={priority ? "eager" : "lazy"}
        priority={priority}
        sizes={sizes}
        src={asset.src}
        style={{ objectPosition: focalPoint }}
      />
    </div>
  );
}
