import type { ImageAsset } from "../types/content";

const steps = [480, 960, 1440];

/** Must match the sizes produced by scripts/images.mjs. */
export function imageWidths(width: number) {
  const max = Math.min(width, 1440);
  return [...steps.filter((s) => s < max), max];
}

interface Props {
  image: ImageAsset;
  /** How wide the image appears, so the browser can pick the smallest suitable file. */
  sizes: string;
  className?: string;
  priority?: boolean;
}

export function ContentImage({ image, sizes, className, priority }: Props) {
  const widths = imageWidths(image.width);
  const path = (w: number, ext: string) => `/images/projects/${image.name}-${w}.${ext}`;
  const srcSet = (ext: string) => widths.map((w) => `${path(w, ext)} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={path(widths[widths.length - 1], "webp")}
        srcSet={srcSet("webp")}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
