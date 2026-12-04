"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { brand, socials } from "@/content/brand";
import { navItems } from "@/content/navigation";
import type { ImageView } from "@/content/types";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

export function Header({ previews }: { previews: ImageView[] }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const current = Math.max(0, navItems.findIndex((item) => item.href === pathname));
  const preview = hovered ?? current;

  return (
    <header className="fixed inset-x-0 top-0 z-40 grid h-[var(--header)] grid-cols-[1fr_auto_1fr] items-stretch border-b bg-page">
      <Dialog.Root open={open} onOpenChange={(next) => { setOpen(next); setHovered(null); }}>
        <Dialog.Trigger className="flex cursor-pointer items-center gap-3 justify-self-start px-3 min-[360px]:px-4 sm:px-5 lg:ps-[1.625rem]">
          <Menu aria-hidden className="size-6" strokeWidth={1.25} />
          <span className="hidden text-sm sm:inline" aria-hidden>{t("menu")}</span>
          <span className="sr-only">{t("open")}</span>
        </Dialog.Trigger>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Content forceMount asChild aria-describedby={undefined}>
                <motion.div
                  className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-ivory outline-none"
                  initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <Dialog.Title className="sr-only">{t("primary")}</Dialog.Title>
                  <div className="grid h-[var(--header)] flex-none grid-cols-[1fr_auto_1fr] items-center border-b">
                    <Dialog.Close className="flex h-full cursor-pointer items-center justify-self-start px-4 sm:px-5 lg:ps-[1.625rem]">
                      <X aria-hidden className="size-6" strokeWidth={1.25} />
                      <span className="sr-only">{t("close")}</span>
                    </Dialog.Close>
                    <Logo className="text-lg lg:text-2xl" />
                  </div>
                  <div className="grid flex-1 grid-rows-[1fr_auto] lg:grid-cols-[3fr_2fr] lg:grid-rows-1">
                    <nav aria-label={t("primary")} className="flex">
                      <ol className="flex w-full flex-col">
                        {navItems.map((item, index) => (
                          <li key={item.key} className="flex flex-1 border-b">
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              onMouseEnter={() => setHovered(index)}
                              onFocus={() => setHovered(index)}
                              aria-current={pathname === item.href ? "page" : undefined}
                              className="group gutter flex w-full items-center gap-5 py-2"
                            >
                              <span className="w-6 text-sm tabular-nums opacity-60">{item.number}</span>
                              <motion.span
                                className="block"
                                initial={{ y: 24, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.12 + index * 0.05 }}
                              >
                                <span className="display block text-[clamp(1.8rem,5.4vh,4.25rem)] transition-opacity group-hover:opacity-60">{t(item.key)}</span>
                              </motion.span>
                              {pathname === item.href && <span aria-hidden className="ms-auto size-2.5 bg-sand" />}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </nav>
                    <div className="flex flex-col lg:border-s">
                      <div className="relative hidden flex-1 lg:block">
                        {previews.map((image, index) => (
                          <Image
                            key={image.src}
                            src={image.src}
                            alt=""
                            fill
                            sizes="40vw"
                            className={cn("object-cover transition-opacity duration-500", index === preview ? "opacity-100" : "opacity-0")}
                          />
                        ))}
                      </div>
                      <div className="gutter flex flex-col items-start gap-3 py-6">
                        <LanguageSwitcher full />
                        <ThemeToggle labelled />
                        <a href={`mailto:${brand.email}`} dir="ltr" className="link-line">{brand.email}</a>
                        <ul className="flex gap-6 text-sm">
                          {socials.map((social) => (
                            <li key={social.name}>
                              <a href={social.href} target="_blank" rel="noreferrer" className="link-line">{social.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>

      <Link href="/" aria-label={t("homeLink")} className="flex items-center">
        <Logo className="text-[0.85rem] min-[360px]:text-[1.05rem] sm:text-2xl lg:text-[1.75rem]" />
      </Link>

      <div className="flex items-stretch justify-end">
        <LanguageSwitcher className="px-1 sm:px-3" />
        {/* Narrow phones have no room here; the switch is in the menu. */}
        <ThemeToggle className="me-3 hidden sm:flex" />
        <Link href="/contact" className="hidden items-center justify-center bg-sand px-6 text-sm font-medium text-ink transition-colors hover:bg-fg hover:text-page lg:flex xl:min-w-52">
          {t("plan")}
        </Link>
      </div>
    </header>
  );
}
