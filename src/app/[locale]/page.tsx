import { getLocale, getTranslations } from "next-intl/server";
import { DestinationIndex } from "@/components/home/destination-index";
import { FeaturedExperiences } from "@/components/home/featured-experiences";
import { Gallery } from "@/components/home/gallery";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Philosophy } from "@/components/home/philosophy";
import { JournalGrid } from "@/components/journal/journal-grid";
import { FinalCta } from "@/components/layout/final-cta";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionTitle } from "@/components/ui/section-title";
import { getArticles, getDestinations, getPackages } from "@/content";
import { getImage } from "@/content/images";
import type { PackageId } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

const featured: PackageId[] = ["whispers-of-japan", "sahara-beyond", "island-of-serenity", "alpine-stillness"];

export function generateMetadata() {
  return pageMetadata("home", "heroPeaks");
}

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home");
  const [packages, articles] = await Promise.all([getPackages(locale), getArticles(locale)]);

  return (
    <>
      <Hero />
      <Intro />
      <section className="section gutter border-b">
        <SectionTitle title={t("featuredTitle")}>
          <ButtonLink href="/experiences">{t("featuredCta")}</ButtonLink>
        </SectionTitle>
        <FeaturedExperiences packages={featured.map((id) => packages.find((p) => p.id === id)!)} />
      </section>
      <section className="section bg-band text-ivory">
        <div className="gutter">
          <SectionTitle title={t("destinationsTitle")}>
            <div className="flex flex-col items-start gap-5 lg:items-end">
              <p>{t("destinationsText")}</p>
              <ButtonLink href="/destinations" className="btn-light">{t("destinationsCta")}</ButtonLink>
            </div>
          </SectionTitle>
        </div>
        <DestinationIndex destinations={getDestinations(locale)} />
      </section>
      <Philosophy />
      <Gallery />
      <section className="section">
        <div className="gutter">
          <SectionTitle title={t("journalTitle")}>
            <ButtonLink href="/journal">{t("journalCta")}</ButtonLink>
          </SectionTitle>
        </div>
        <JournalGrid articles={articles.slice(0, 3)} variant="columns" />
      </section>
      <FinalCta
        title={t("ctaTitle")}
        text={t("ctaText")}
        image={getImage("saharaDunes", locale)}
        primary={{ href: "/experiences", label: t("ctaButton") }}
        secondary={{ href: "/contact", label: t("ctaSecondary") }}
      />
    </>
  );
}
