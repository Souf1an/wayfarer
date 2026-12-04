import { getLocale, getTranslations } from "next-intl/server";
import { JournalGrid } from "@/components/journal/journal-grid";
import { PageHeader } from "@/components/layout/page-header";
import { getArticles } from "@/content";
import { articleBases } from "@/content/journal/base";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata("journal", "kyotoStreet");
}

export default async function JournalPage({ searchParams }: PageProps<"/[locale]/journal">) {
  const { article } = await searchParams;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("journal");
  const initial = articleBases.find((a) => a.id === article)?.id ?? null;

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <JournalGrid key={initial} articles={await getArticles(locale)} variant="editorial" initialArticle={initial} />
    </>
  );
}
