import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getImage, type ImageKey } from "@/content/images";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

type Page = "home" | "experiences" | "destinations" | "about" | "journal" | "contact";

export async function pageMetadata(page: Page, imageKey: ImageKey): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  const href = page === "home" ? "/" : `/${page}`;
  const title = t(page);
  const description = page === "home" ? t("siteDescription") : t(`${page}Description`);
  const image = getImage(imageKey, locale);

  return {
    title: page === "home" ? { absolute: `WAYFARER | ${title}` } : title,
    description,
    alternates: {
      canonical: getPathname({ locale, href }),
      languages: Object.fromEntries(routing.locales.map((l) => [l, getPathname({ locale: l, href })])),
    },
    openGraph: {
      title: `${title} | WAYFARER`,
      description,
      siteName: "WAYFARER",
      locale,
      type: "website",
      images: [{ url: image.src.replace("w=2400", "w=1200"), alt: image.alt }],
    },
  };
}
