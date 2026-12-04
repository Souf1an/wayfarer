import { getLocale, getTranslations } from "next-intl/server";
import { DestinationList } from "@/components/destinations/destination-list";
import { PageHeader } from "@/components/layout/page-header";
import { getDestinations, getPackages } from "@/content";
import { getImage } from "@/content/images";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata("destinations", "vernazza");
}

export default async function DestinationsPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("destinations");
  const destinations = getDestinations(locale);

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} image={getImage("vernazza", locale)} />
      <nav aria-label={t("indexLabel")} className="overflow-x-auto border-b">
        <ul className="flex">
          {destinations.map((destination) => (
            <li key={destination.id} className="flex-1 border-e last:border-e-0">
              <a href={`#${destination.id}`} className="flex min-h-14 items-center justify-center whitespace-nowrap px-5 text-sm transition-colors hover:bg-surface">
                {destination.country}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <DestinationList destinations={destinations} packages={await getPackages(locale)} />
    </>
  );
}
