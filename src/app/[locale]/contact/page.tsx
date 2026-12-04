import { getLocale, getTranslations } from "next-intl/server";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { PageHeader } from "@/components/layout/page-header";
import { Photo } from "@/components/ui/photo";
import { getPackages } from "@/content";
import { brand, socials } from "@/content/brand";
import { getImage } from "@/content/images";
import type { Locale } from "@/i18n/routing";
import { UNDECIDED } from "@/lib/inquiry-schema";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata("contact", "atoll");
}

export default async function ContactPage({ searchParams }: PageProps<"/[locale]/contact">) {
  const query = await searchParams;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("contact");
  const packages = (await getPackages(locale)).map(({ id, name }) => ({ id, name }));
  const initial = [...packages.map((p) => p.id as string), UNDECIDED].find((id) => id === query.package) ?? "";

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="grid lg:grid-cols-12">
        <section aria-labelledby="form-title" className="gutter section lg:col-span-7">
          <h2 id="form-title" className="display d-m mb-10">{t("formTitle")}</h2>
          <InquiryForm key={initial} packages={packages} initialPackage={initial} />
        </section>
        <aside className="flex flex-col border-t lg:col-span-5 lg:border-s lg:border-t-0">
          <div className="relative aspect-[4/3]">
            <Photo image={getImage("atoll", locale)} sizes="(min-width: 64rem) 40vw, 100vw" eager />
          </div>
          <div className="gutter py-12">
            <h2 className="display d-s mb-6">{t("detailsTitle")}</h2>
            <dl className="divide-y border-y">
              <div className="py-4">
                <dt className="text-sm text-muted">{t("email")}</dt>
                <dd><a className="link-line" dir="ltr" href={`mailto:${brand.email}`}>{brand.email}</a></dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted">{t("phone")}</dt>
                <dd><a className="link-line" dir="ltr" href={brand.phoneHref}>{brand.phone}</a></dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted">{t("studio")}</dt>
                <dd>{t("studioValue")}</dd>
              </div>
            </dl>
            <h2 className="display d-s mb-4 mt-10">{t("follow")}</h2>
            <ul className="flex flex-wrap gap-6">
              {socials.map((social) => (
                <li key={social.name}>
                  <a href={social.href} target="_blank" rel="noreferrer" className="link-line">{social.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
