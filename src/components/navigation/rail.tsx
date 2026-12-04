"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { navItems } from "@/content/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** Fixed numbered index of the six pages (desktop). */
export function Rail() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav aria-label={t("primary")} className="fixed bottom-0 start-0 top-[var(--header)] z-30 hidden w-[var(--rail)] border-e bg-page lg:block">
      <ol className="flex h-full flex-col">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.key} className="flex-1 border-b last:border-b-0">
              <Link href={item.href} aria-current={active ? "page" : undefined} className="group relative flex h-full items-center justify-center">
                {active && <motion.span layoutId="rail-mark" className="absolute inset-y-0 end-0 w-[3px] bg-fg" />}
                <span className={cn("text-sm tabular-nums transition-opacity", active ? "font-semibold underline underline-offset-8" : "opacity-45 group-hover:opacity-100")}>
                  {item.number}
                </span>
                <span className="pointer-events-none absolute start-full top-1/2 z-10 -translate-y-1/2 whitespace-nowrap bg-fg px-4 py-2 text-sm text-page opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {t(item.key)}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
