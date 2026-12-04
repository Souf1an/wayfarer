import "server-only";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { destinations } from "./destinations";
import { getImage } from "./images";
import { articleBases } from "./journal/base";
import { ar as articlesAr } from "./journal/ar";
import { en as articlesEn } from "./journal/en";
import { fr as articlesFr } from "./journal/fr";
import { ar as packagesAr } from "./packages/ar";
import { packageBases } from "./packages/base";
import { en as packagesEn } from "./packages/en";
import { fr as packagesFr } from "./packages/fr";
import type { Category, DestinationId, ImageView, PackageId, PackageText, ArticleId, ArticleText } from "./types";

const packageText = { fr: packagesFr, en: packagesEn, ar: packagesAr };
const articleText = { fr: articlesFr, en: articlesEn, ar: articlesAr };

// Western digits in every language; formatted on the server to avoid hydration drift.
const numberLocale: Record<Locale, string> = { fr: "fr-FR", en: "en-US", ar: "ar-u-nu-latn" };

export interface PackageView extends PackageText {
  id: PackageId;
  destination: DestinationId;
  country: string;
  category: Category;
  categoryLabel: string;
  duration: string;
  price: string;
  groupSize: string;
  image: ImageView;
}

export async function getPackages(locale: Locale): Promise<PackageView[]> {
  const t = await getTranslations({ locale, namespace: "package" });
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return packageBases.map((base) => ({
    ...packageText[locale][base.id],
    id: base.id,
    destination: base.destination,
    country: destinations.find((d) => d.id === base.destination)!.country[locale],
    category: base.category,
    categoryLabel: t(`category.${base.category}`),
    duration: t("days", { count: base.days }),
    // The isolate keeps "$3,200" in order inside right-to-left text.
    price: locale === "ar" ? `\u2066${money.format(base.priceUsd)}\u2069` : money.format(base.priceUsd),
    groupSize: t("group", { min: base.groupMin, max: base.groupMax }),
    image: getImage(base.image, locale),
  }));
}

export interface DestinationView {
  id: DestinationId;
  name: string;
  country: string;
  description: string;
  image: ImageView;
  detail: ImageView;
}

export function getDestinations(locale: Locale): DestinationView[] {
  return destinations.map((d) => ({
    id: d.id,
    name: d.name[locale],
    country: d.country[locale],
    description: d.description[locale],
    image: getImage(d.image, locale),
    detail: getImage(d.detail, locale),
  }));
}

export interface ArticleView extends ArticleText {
  id: ArticleId;
  date: string;
  dateIso: string;
  readingTime: string;
  image: ImageView;
}

export async function getArticles(locale: Locale): Promise<ArticleView[]> {
  const t = await getTranslations({ locale, namespace: "journal" });
  const date = new Intl.DateTimeFormat(numberLocale[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return articleBases.map((base) => ({
    ...articleText[locale][base.id],
    id: base.id,
    date: date.format(new Date(base.date)),
    dateIso: base.date,
    readingTime: t("minutes", { count: base.minutes }),
    image: getImage(base.image, locale),
  }));
}
