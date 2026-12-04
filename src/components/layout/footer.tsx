import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { brand, socials } from "@/content/brand";
import { navItems } from "@/content/navigation";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const heading = "display d-s mb-5";

  return (
    <footer className="bg-band text-ivory">
      <div className="grid md:grid-cols-2 xl:grid-cols-4">
        <div className="gutter border-b py-12 md:border-e">
          <Logo className="text-2xl" />
          <p className="mt-5 max-w-xs text-ivory/75">{t("description")}</p>
          <p className="mt-4" lang="en" dir="ltr">{brand.tagline}</p>
        </div>
        <nav aria-label={t("explore")} className="gutter border-b py-12 xl:border-e">
          <h2 className={heading}>{t("explore")}</h2>
          <ol className="space-y-2">
            {navItems.map((item) => (
              <li key={item.key} className="flex gap-4">
                <span aria-hidden className="w-6 text-sm tabular-nums text-ivory/50">{item.number}</span>
                <Link href={item.href} className="link-line">{nav(item.key)}</Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="gutter border-b py-12 md:border-e">
          <h2 className={heading}>{t("contact")}</h2>
          <ul className="space-y-2">
            <li><a className="link-line" dir="ltr" href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li><a className="link-line" dir="ltr" href={brand.phoneHref}>{brand.phone}</a></li>
          </ul>
          <h2 className={`${heading} mt-8`}>{t("follow")}</h2>
          <ul className="flex flex-wrap gap-5">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer" className="link-line">{social.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="gutter border-b py-12">
          <h2 className={heading}>{t("language")}</h2>
          <LanguageSwitcher full />
        </div>
      </div>
      <p aria-hidden dir="ltr" lang="en" className="select-none overflow-hidden whitespace-nowrap border-b py-8 text-center font-[family-name:var(--font-bodoni)] text-[13vw] leading-none lg:text-[calc((100vw-var(--rail))*0.128)]">
        {brand.name}
      </p>
      <div className="gutter flex flex-col gap-2 py-6 text-sm text-ivory/65 md:flex-row md:justify-between">
        <p>{t("rights", { year: "2026" })}</p>
        <p>{t("fiction")}</p>
      </div>
    </footer>
  );
}
