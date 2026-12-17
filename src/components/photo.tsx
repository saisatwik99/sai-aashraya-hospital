import { type PhotoName, photos } from "@/config/photos";
import { withBasePath } from "@/lib/base-path";

/**
 * A photograph from `public/photos`. Each one is stored at a few widths so a
 * phone on a slow connection downloads a small file and a large screen a
 * sharp one; `sizes` tells the browser how wide the photograph is drawn.
 */
export function Photo({
  name,
  alt,
  sizes,
  className,
  focus,
  priority = false,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  className?: string;
  /** The point that stays in view when the photograph is cropped: a CSS `object-position`. */
  focus?: string;
  /** Load straight away. For the one photograph at the top of the page. */
  priority?: boolean;
}) {
  const { width, height, widths } = photos[name];
  const file = withBasePath(`/photos/${name}`);
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={widths.map((w) => `${file}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
      />
      <img
        src={`${file}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </picture>
  );
}
