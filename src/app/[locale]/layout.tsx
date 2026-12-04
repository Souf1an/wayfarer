import type { Metadata } from "next";
import { Amiri, Bodoni_Moda, IBM_Plex_Sans_Arabic, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion";
import { Header } from "@/components/navigation/header";
import { InlineScript } from "@/components/theme/inline-script";
import { Rail } from "@/components/navigation/rail";
import { siteUrl } from "@/content/brand";
import { getImage } from "@/content/images";
import { navItems } from "@/content/navigation";
import { routing } from "@/i18n/routing";
import { themeScript } from "@/lib/theme";
import "../globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni", axes: ["opsz"] });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", preload: false });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-plex-arabic", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `WAYFARER | ${t("home")}`, template: "%s | WAYFARER" },
    description: t("siteDescription"),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("nav");
  const previews = navItems.map((item) => getImage(item.image, locale));

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      // The theme script may add data-theme before React hydrates.
      suppressHydrationWarning
      className={`${bodoni.variable} ${instrument.variable} ${amiri.variable} ${plexArabic.variable}`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body>
        <NextIntlClientProvider>
          <MotionProvider>
            <a href="#content" className="sr-only bg-fg px-5 py-3 text-page focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60]">
              {t("skip")}
            </a>
            <Header previews={previews} />
            <Rail />
            <div className="pt-[var(--header)] lg:ps-[var(--rail)]">
              <main id="content">{children}</main>
              <Footer />
            </div>
          </MotionProvider>
        </NextIntlClientProvider>
        <noscript>
          <style>{`.reveal,.reveal-img{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
