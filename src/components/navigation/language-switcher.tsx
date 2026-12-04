"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const names = { fr: "Français", en: "English", ar: "العربية" } as const;
const short = { fr: "FR", en: "EN", ar: "ع" } as const;

export function LanguageSwitcher({ full, className }: { full?: boolean; className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center", full ? "flex-wrap gap-6" : "gap-0.5", className)}>
      {routing.locales.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          aria-label={names[item]}
          aria-current={item === locale ? "true" : undefined}
          onClick={() => router.replace(pathname + window.location.search, { locale: item, scroll: false })}
          className={cn(
            "min-h-10 min-w-8 cursor-pointer text-sm",
            item === locale ? "underline decoration-1 underline-offset-8" : "opacity-60 hover:opacity-100",
          )}
        >
          {full ? names[item] : short[item]}
        </button>
      ))}
    </div>
  );
}
