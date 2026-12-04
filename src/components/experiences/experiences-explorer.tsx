"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { PackageView } from "@/content";
import { CATEGORIES, type Category, type DestinationId, type PackageId } from "@/content/types";
import { cn } from "@/lib/utils";
import { PackageDialog } from "./package-dialog";
import { PackageTile } from "./package-tile";

interface Props {
  packages: PackageView[];
  initialCategory: Category | null;
  initialDestination: DestinationId | null;
  initialPackage: PackageId | null;
}

// A repeating four-tile rhythm: wide, narrow and lowered, narrow, wide and lowered.
const layout = [
  { span: "md:col-span-7", ratio: "aspect-[4/5] lg:aspect-[6/5]" },
  { span: "md:col-span-5 md:pt-32", ratio: "aspect-[4/5]" },
  { span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { span: "md:col-span-7 md:pt-24", ratio: "aspect-[4/5] lg:aspect-[6/5]" },
];

export function ExperiencesExplorer({ packages, initialCategory, initialDestination, initialPackage }: Props) {
  const t = useTranslations("experiences");
  const p = useTranslations("package");
  const [category, setCategory] = useState(initialCategory);
  const [destination, setDestination] = useState(initialDestination);
  const [selected, setSelected] = useState<PackageView | null>(packages.find((item) => item.id === initialPackage) ?? null);

  const visible = packages.filter(
    (item) => (!category || item.category === category) && (!destination || item.destination === destination),
  );
  const country = packages.find((item) => item.destination === destination)?.country;

  // Keeps the address shareable without a navigation or reload.
  function syncUrl(nextCategory: Category | null, nextDestination: DestinationId | null) {
    const query = new URLSearchParams();
    if (nextCategory) query.set("category", nextCategory);
    if (nextDestination) query.set("destination", nextDestination);
    const suffix = query.size ? `?${query}` : "";
    window.history.replaceState(null, "", window.location.pathname + suffix);
  }

  function choose(nextCategory: Category | null, nextDestination: DestinationId | null) {
    setCategory(nextCategory);
    setDestination(nextDestination);
    syncUrl(nextCategory, nextDestination);
  }

  return (
    <>
      <div className="sticky top-[var(--header)] z-20 border-b bg-page">
        <div role="group" aria-label={t("filterLabel")} className="flex overflow-x-auto">
          {[null, ...CATEGORIES].map((value) => {
            const active = category === value;
            const count = packages.filter((item) => (!value || item.category === value) && (!destination || item.destination === destination)).length;
            return (
              <button
                key={value ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => choose(value, destination)}
                className={cn(
                  "min-h-16 flex-1 cursor-pointer whitespace-nowrap border-e px-5 text-sm transition-colors last:border-e-0",
                  active ? "bg-fg text-page" : "hover:bg-surface",
                )}
              >
                {value ? p(`categoryPlural.${value}`) : t("all")}
                <sup className="ms-1.5 tabular-nums opacity-70">{count}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <div className="gutter py-6 text-sm text-muted">
        <p role="status">
          {t("results", { count: visible.length })}
          {destination && country && <span className="block">{t("destinationFilter", { country })}</span>}
        </p>
        {destination && (
          <button type="button" onClick={() => choose(null, null)} className="mt-2 cursor-pointer text-fg underline underline-offset-4">
            {t("clear")}
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="gutter pb-32 pt-10">
          <p className="display d-s">{t("empty")}</p>
          <button type="button" onClick={() => choose(null, null)} className="btn mt-8">{t("clear")}</button>
        </div>
      ) : (
        <ul className="gutter grid gap-x-12 gap-y-20 pb-28 md:grid-cols-12 lg:gap-x-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, index) => (
              <motion.li
                key={item.id}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={layout[index % 4].span}
              >
                <PackageTile item={item} onOpen={setSelected} ratio={layout[index % 4].ratio} sizes="(min-width: 48rem) 55vw, 100vw" heading="h2" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <PackageDialog
        item={selected}
        onClose={() => {
          setSelected(null);
          if (window.location.search.includes("package=")) syncUrl(category, destination);
        }}
      />
    </>
  );
}
