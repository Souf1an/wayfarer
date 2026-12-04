import { getLocale, getTranslations } from "next-intl/server";
import { ExperiencesExplorer } from "@/components/experiences/experiences-explorer";
import { PageHeader } from "@/components/layout/page-header";
import { getPackages } from "@/content";
import { destinations } from "@/content/destinations";
import { packageBases } from "@/content/packages/base";
import { CATEGORIES } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata("experiences", "saharaCaravan");
}

export default async function ExperiencesPage({ searchParams }: PageProps<"/[locale]/experiences">) {
  const query = await searchParams;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("experiences");

  const category = CATEGORIES.find((c) => c === query.category) ?? null;
  const destination = destinations.find((d) => d.id === query.destination)?.id ?? null;
  const selected = packageBases.find((p) => p.id === query.package)?.id ?? null;

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <ExperiencesExplorer
        key={`${category}-${destination}-${selected}`}
        packages={await getPackages(locale)}
        initialCategory={category}
        initialDestination={destination}
        initialPackage={selected}
      />
    </>
  );
}
