import { getLocale, getTranslations } from "next-intl/server";
import { ImageReveal } from "@/components/motion/motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Photo } from "@/components/ui/photo";
import { getImage, type ImageKey } from "@/content/images";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// Mosaic on a 12-column grid with fixed row units, so the pieces interlock.
const tiles: { image: ImageKey; area: string }[] = [
  { image: "kyotoStreet", area: "col-span-2 row-span-3 md:col-span-7 md:row-span-4" },
  { image: "pasta", area: "col-span-1 row-span-2 md:col-span-5 md:row-span-2" },
  { image: "fountain", area: "col-span-1 row-span-2 md:col-span-2 md:row-span-3" },
  { image: "overwater", area: "col-span-2 row-span-2 md:col-span-3 md:row-span-3" },
  { image: "paineHorns", area: "col-span-1 row-span-3 md:col-span-4 md:row-span-3" },
  { image: "table", area: "col-span-1 row-span-3 md:col-span-3 md:row-span-3" },
  { image: "tokyoAlley", area: "col-span-2 row-span-2 md:col-span-3" },
  { image: "woodRoom", area: "col-span-2 row-span-2" },
];

export async function Gallery() {
  const t = await getTranslations("home");
  const locale = (await getLocale()) as Locale;

  return (
    <section className="section gutter border-b">
      <SectionTitle title={t("galleryTitle")} />
      <ul className="mt-14 grid auto-rows-[5.5rem] grid-cols-2 gap-3 md:grid-cols-12 md:auto-rows-[6.5rem] lg:gap-5">
        {tiles.map((tile) => (
          <li key={tile.image} className={cn("relative", tile.area)}>
            <ImageReveal className="absolute inset-0">
              <Photo image={getImage(tile.image, locale)} sizes="(min-width: 48rem) 50vw, 100vw" />
            </ImageReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
