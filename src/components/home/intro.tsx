import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/motion";
import { brand } from "@/content/brand";
import { Link } from "@/i18n/navigation";

export async function Intro() {
  const t = await getTranslations("home");

  return (
    <section className="section gutter relative border-b text-center">
      {/* Guide lines above and below the text, never behind it. */}
      <div aria-hidden className="absolute start-1/2 top-0 h-12 w-px bg-fg/20 lg:h-20" />
      <div aria-hidden className="absolute bottom-0 start-1/2 h-12 w-px bg-fg/20 lg:h-20" />
      <Reveal className="relative mx-auto max-w-5xl">
        <p className="mx-auto w-fit text-muted" lang="en" dir="ltr">{brand.tagline}</p>
        <h2 className="display d-xl mt-8">{t("introTitle")}</h2>
        <div className="mx-auto mt-10 max-w-2xl">
          <p className="lead mx-auto">{t("introText")}</p>
          <Link href="/about" className="mt-8 inline-block underline underline-offset-8">{t("introCta")}</Link>
        </div>
      </Reveal>
    </section>
  );
}
