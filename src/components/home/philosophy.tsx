import { getLocale, getTranslations } from "next-intl/server";
import { ImageReveal, Reveal } from "@/components/motion/motion";
import { Photo } from "@/components/ui/photo";
import { getImage } from "@/content/images";
import type { Locale } from "@/i18n/routing";

const principles = ["itineraries", "stays", "expertise", "groups", "detail"] as const;

export async function Philosophy() {
  const t = await getTranslations("home");
  const locale = (await getLocale()) as Locale;

  return (
    <section className="border-b">
      <Reveal className="gutter section border-b">
        <h2 className="display d-l mx-auto max-w-[18ch] text-center">{t("philosophyTitle")}</h2>
      </Reveal>
      <ul className="grid md:grid-cols-2 lg:grid-cols-3">
        {principles.map((key) => (
          <li key={key} className="gutter flex flex-col justify-between gap-10 border-b py-10 md:border-e lg:min-h-72 lg:px-10">
            <h3 className="display text-[clamp(1.75rem,2.3vw,2.75rem)] leading-[1.05] rtl:leading-[1.35]">{t(`principles.${key}.title`)}</h3>
            <p className="max-w-sm">{t(`principles.${key}.text`)}</p>
          </li>
        ))}
        <li className="border-b">
          <ImageReveal className="relative h-full min-h-72">
            <Photo image={getImage("terraceRoom", locale)} sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw" />
          </ImageReveal>
        </li>
      </ul>
    </section>
  );
}
