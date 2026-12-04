"use client";

import { useTranslations } from "next-intl";
import { ImageReveal } from "@/components/motion/motion";
import { Photo } from "@/components/ui/photo";
import type { PackageView } from "@/content";
import { cn } from "@/lib/utils";

interface Props {
  item: PackageView;
  onOpen: (item: PackageView) => void;
  ratio?: string;
  sizes?: string;
  heading?: "h2" | "h3";
}

export function PackageTile({ item, onOpen, ratio = "aspect-[4/5]", sizes = "(min-width: 48rem) 45vw, 100vw", heading: Heading = "h3" }: Props) {
  const t = useTranslations("package");

  return (
    <article className="zoom-parent group relative">
      <ImageReveal className={cn("zoom relative w-full", ratio)}>
        <Photo image={item.image} sizes={sizes} />
      </ImageReveal>
      <div className="mt-5 flex flex-wrap justify-between gap-x-6 text-sm text-muted">
        <span>{item.country}, {item.duration}</span>
        <span>{item.categoryLabel}</span>
      </div>
      <Heading className="display d-m mt-2">
        {/* The button stretches over the whole tile. */}
        <button type="button" aria-haspopup="dialog" onClick={() => onOpen(item)} className="cursor-pointer text-start uppercase after:absolute after:inset-0">
          {item.name}
        </button>
      </Heading>
      <p className="mt-3 max-w-md">{item.short}</p>
      <p className="mt-4 flex items-baseline justify-between gap-4 border-t pt-4">
        <span>{t("from")} <strong className="font-semibold">{item.price}</strong></span>
        <span aria-hidden className="text-sm underline underline-offset-4">{t("view")}</span>
      </p>
    </article>
  );
}
