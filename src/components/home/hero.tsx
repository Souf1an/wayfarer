import { getLocale, getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { Parallax } from "@/components/motion/motion";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { getImage } from "@/content/images";
import type { Locale } from "@/i18n/routing";

export async function Hero() {
  const t = await getTranslations("home");
  const locale = (await getLocale()) as Locale;

  return (
    <section className="flex min-h-[calc(100svh-var(--header))] flex-col border-b">
      <div className="relative flex min-h-[30rem] flex-1 items-end text-ivory">
        <Parallax className="absolute inset-0 bg-ink">
          <Photo image={getImage("heroPeaks", locale)} sizes="100vw" preload />
        </Parallax>
        <div aria-hidden className="absolute inset-0 bg-ink/25" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-ink/75 to-transparent" />
        {/* A single guide line through the photograph, continuing the page grid. */}
        <div aria-hidden className="absolute inset-y-0 start-[66.66%] hidden w-px bg-ivory/25 lg:block" />
        <h1 className="display gutter relative max-w-[13ch] pb-8 text-[clamp(2.9rem,min(11.5vw,17svh),12rem)] leading-[0.86] lg:pb-10 rtl:leading-[1.2]">
          {/* Keeps hyphenated words such as "au-delà" on one line. */}
          {t("heroTitle").split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span className="whitespace-nowrap">{word}</span>
            </Fragment>
          ))}
        </h1>
      </div>
      <div className="grid md:grid-cols-12">
        <div className="gutter border-b py-6 md:col-span-5 md:border-b-0 md:border-e lg:py-8">
          <p className="max-w-md">{t("heroText")}</p>
        </div>
        <div className="gutter border-b py-6 md:col-span-3 md:border-b-0 md:border-e lg:py-8">
          <p className="display d-s">{t("heroCount")}</p>
        </div>
        <ButtonLink href="/experiences" className="btn-solid gutter min-h-24 text-base md:col-span-4">
          {t("heroCta")}
        </ButtonLink>
      </div>
    </section>
  );
}
