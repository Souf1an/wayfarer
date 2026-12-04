import { getLocale, getTranslations } from "next-intl/server";
import { FinalCta } from "@/components/layout/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { ImageReveal, Reveal } from "@/components/motion/motion";
import { Photo } from "@/components/ui/photo";
import { getImage } from "@/content/images";
import { team } from "@/content/team";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Item = { title: string; text: string };

export function generateMetadata() {
  return pageMetadata("about", "kasbah");
}

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("about");
  const story = t.raw("story") as string[];
  const different = t.raw("different") as Item[];
  const approach = t.raw("approach") as Item[];
  const values = t.raw("values") as Item[];

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} image={getImage("paineHikers", locale)} />

      <section className="grid border-b lg:grid-cols-2">
        <Reveal className="gutter section">
          <h2 className="display d-l">{t("storyTitle")}</h2>
          {story.map((paragraph) => <p key={paragraph} className="lead mt-6">{paragraph}</p>)}
        </Reveal>
        <ImageReveal className="relative min-h-[30rem] lg:border-s">
          <Photo image={getImage("fieldNotes", locale)} sizes="(min-width: 64rem) 50vw, 100vw" />
        </ImageReveal>
      </section>

      <section className="section gutter bg-olive text-center text-ivory">
        <Reveal>
          <h2 className="text-ivory/80">{t("philosophyTitle")}</h2>
          <blockquote className="display d-l mx-auto mt-8 max-w-5xl">{t("philosophy")}</blockquote>
        </Reveal>
      </section>

      <section className="border-b">
        <div className="gutter section border-b">
          <h2 className="display d-l">{t("differentTitle")}</h2>
        </div>
        <ul className="grid lg:grid-cols-3">
          {different.map((item) => (
            <li key={item.title} className="gutter border-b py-12 last:border-b-0 lg:border-b-0 lg:border-e lg:px-10 lg:last:border-e-0">
              <h3 className="display text-[clamp(1.75rem,2.3vw,2.75rem)] leading-[1.05] rtl:leading-[1.35]">{item.title}</h3>
              <p className="mt-5 max-w-sm">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid border-b lg:grid-cols-12">
        <ImageReveal className="relative min-h-[24rem] lg:col-span-5 lg:border-e">
          <Photo image={getImage("saharaSteps", locale)} sizes="(min-width: 64rem) 40vw, 100vw" />
        </ImageReveal>
        <div className="lg:col-span-7">
          <h2 className="display d-l gutter border-b py-14">{t("approachTitle")}</h2>
          {/* A real sequence, so it is numbered. */}
          <ol>
            {approach.map((step, index) => (
              <li key={step.title} className="gutter grid grid-cols-[3rem_1fr] gap-4 border-b py-8 last:border-b-0">
                <span aria-hidden className="display d-m text-accent">{index + 1}</span>
                <div>
                  <h3 className="display d-s">{step.title}</h3>
                  <p className="mt-2 max-w-md">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section gutter border-b bg-surface">
        <h2 className="display d-l">{t("valuesTitle")}</h2>
        <dl className="mt-14 border-t">
          {values.map((value) => (
            <div key={value.title} className="grid gap-3 border-b py-8 md:grid-cols-2 md:items-baseline">
              <dt className="display d-l">{value.title}</dt>
              <dd className="lead">{value.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section gutter border-b">
        <h2 className="display d-l">{t("teamTitle")}</h2>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((person, index) => (
            <li key={person.id} className={index % 2 ? "xl:pt-20" : undefined}>
              <ImageReveal className="relative aspect-[3/4]">
                <Photo image={getImage(person.image, locale)} sizes="(min-width: 80rem) 22vw, (min-width: 40rem) 45vw, 100vw" />
              </ImageReveal>
              <h3 className="display d-s mt-5">{person.name[locale]}</h3>
              <p className="mt-1 text-sm text-muted">{person.role[locale]}</p>
              <p className="mt-3">{person.bio[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <FinalCta title={t("ctaTitle")} image={getImage("alpineMeadow", locale)} primary={{ href: "/experiences", label: t("ctaButton") }} />
    </>
  );
}
