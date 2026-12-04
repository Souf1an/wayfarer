"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { PackageDialog } from "@/components/experiences/package-dialog";
import { ImageReveal, Reveal } from "@/components/motion/motion";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import type { DestinationView, PackageView } from "@/content";
import { cn } from "@/lib/utils";

export function DestinationList({ destinations, packages }: { destinations: DestinationView[]; packages: PackageView[] }) {
  const t = useTranslations("destinations");
  const [selected, setSelected] = useState<PackageView | null>(null);

  return (
    <>
      {destinations.map((destination, index) => {
        const flipped = index % 2 === 1;
        const related = packages.filter((item) => item.destination === destination.id);
        return (
          <section key={destination.id} id={destination.id} aria-labelledby={`${destination.id}-title`} className="grid border-b lg:grid-cols-12">
            <ImageReveal className={cn("relative aspect-[4/5] sm:aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:min-h-[46rem]", flipped && "lg:order-2")}>
              <Photo image={destination.image} sizes="(min-width: 64rem) 55vw, 100vw" />
            </ImageReveal>
            <div className={cn("flex flex-col lg:col-span-5", flipped ? "lg:border-e" : "lg:border-s")}>
              <Reveal className="gutter flex-1 py-12 lg:py-16">
                <p className="text-muted">{destination.country}</p>
                <h2 id={`${destination.id}-title`} className="display mt-2 text-[clamp(2.2rem,4vw,4.5rem)]">{destination.name}</h2>
                <p className="lead mt-6">{destination.description}</p>
                <div className="relative mt-8 aspect-[3/2] w-3/5 max-w-72">
                  <Photo image={destination.detail} sizes="18rem" />
                </div>
              </Reveal>
              <div className="border-t">
                <h3 className="gutter pb-2 pt-6 text-sm text-muted">{t("journeys")}</h3>
                <ul>
                  {related.map((item) => (
                    <li key={item.id} className="border-b">
                      <button type="button" aria-haspopup="dialog" onClick={() => setSelected(item)} className="gutter flex w-full cursor-pointer flex-wrap items-baseline justify-between gap-x-6 py-4 text-start transition-colors hover:bg-surface">
                        <span className="display d-s">{item.name}</span>
                        <span className="text-sm text-muted">{item.duration}, {item.price}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="gutter py-5">
                  <ButtonLink href={{ pathname: "/experiences", query: { destination: destination.id } }} className="w-full">
                    {t("viewAll")}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <PackageDialog item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
