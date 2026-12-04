import Image from "next/image";
import type { ImageView } from "@/content/types";
import { cn } from "@/lib/utils";

/** Fills its positioned parent, which sets the aspect ratio. */
export function Photo({ image, sizes, preload, eager, className }: { image: ImageView; sizes: string; preload?: boolean; eager?: boolean; className?: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      preload={preload}
      loading={eager ? "eager" : undefined}
      className={cn("object-cover", className)}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}
