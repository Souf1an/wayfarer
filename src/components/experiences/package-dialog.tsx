"use client";

import { Check, Minus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Modal } from "@/components/ui/dialog";
import { Photo } from "@/components/ui/photo";
import type { PackageView } from "@/content";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t py-8">
      <h3 className="display d-s mb-4">{title}</h3>
      {children}
    </section>
  );
}

function ServiceList({ items, included }: { items: string[]; included?: boolean }) {
  const Icon = included ? Check : Minus;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Icon aria-hidden className="mt-1.5 size-4 flex-none text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PackageDialog({ item, onClose }: { item: PackageView | null; onClose: () => void }) {
  const t = useTranslations("package");
  // Keeps the content on screen while the closing animation runs.
  const [shown, setShown] = useState(item);
  if (item && item !== shown) setShown(item);
  if (!shown) return null;

  const facts = [
    [t("destination"), `${shown.place}, ${shown.country}`],
    [t("duration"), shown.duration],
    [t("categoryLabel"), shown.categoryLabel],
    [t("price"), `${shown.price} ${t("perPerson")}`],
    [t("groupSize"), shown.groupSize],
  ];

  return (
    <Modal open={item !== null} onClose={onClose} title={shown.name} closeLabel={t("close")} className="lg:inset-x-[6vw]">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[5fr_7fr] lg:overflow-hidden">
        <div className="relative h-[42svh] min-h-60 lg:h-full">
          <Photo image={shown.image} sizes="(min-width: 64rem) 40vw, 100vw" eager />
        </div>
        <div className="lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain" tabIndex={0}>
          <div className="gutter pb-8 pt-10 lg:pt-16">
            <h2 className="display d-m">{shown.name}</h2>
            <p className="lead mt-5">{shown.description}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">{t("priceNote")}</p>
          </div>
          <div className="gutter pb-6">
            <Block title={t("highlights")}>
              <ul className="space-y-2">
                {shown.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </Block>
            <Block title={t("itinerary")}>
              <ol>
                {shown.itinerary.map((day, index) => (
                  <li key={day.title} className="grid gap-x-6 border-b py-4 last:border-b-0 sm:grid-cols-[6rem_1fr]">
                    <p className="text-sm text-muted">{t("day", { number: String(index + 1) })}</p>
                    <div>
                      <h4 className="font-semibold">{day.title}</h4>
                      <p>{day.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>
            <Block title={t("accommodation")}><p>{shown.accommodation}</p></Block>
            <Block title={t("transport")}><p>{shown.transport}</p></Block>
            <div className="grid gap-x-8 md:grid-cols-2">
              <Block title={t("included")}><ServiceList items={shown.included} included /></Block>
              <Block title={t("excluded")}><ServiceList items={shown.excluded} /></Block>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-none items-center justify-between gap-4 border-t px-5 py-3">
        <p className="hidden sm:block">
          <span className="display d-s block">{shown.price}</span>
          <span className="text-sm text-muted">{t("perPerson")}</span>
        </p>
        <ButtonLink href={{ pathname: "/contact", query: { package: shown.id } }} className="btn-solid w-full sm:w-auto">
          {t("inquire")}
        </ButtonLink>
      </div>
    </Modal>
  );
}
