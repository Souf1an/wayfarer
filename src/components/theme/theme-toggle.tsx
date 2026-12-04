"use client";

import { Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { THEME_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

const CHANGE = "wayfarer-theme-change";
const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

function saved() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

const isDark = () => {
  const chosen = document.documentElement.getAttribute("data-theme");
  return chosen ? chosen === "dark" : systemDark().matches;
};

function subscribe(onChange: () => void) {
  const media = systemDark();
  media.addEventListener("change", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

function apply(theme: string | null) {
  if (theme) document.documentElement.setAttribute("data-theme", theme);
  else document.documentElement.removeAttribute("data-theme");
  window.dispatchEvent(new Event(CHANGE));
}

export function ThemeToggle({ labelled, className }: { labelled?: boolean; className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  // Changing language re-renders <html>, which can drop the attribute.
  useLayoutEffect(() => {
    const theme = saved();
    if (theme) apply(theme);
  }, [locale]);

  function toggle() {
    const next = isDark() ? "light" : "dark";
    // Choosing what the system already uses goes back to following the system.
    const followSystem = (next === "dark") === systemDark().matches;
    try {
      if (followSystem) localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked: the choice lasts for this page view only.
      apply(next);
      return;
    }
    apply(followSystem ? null : next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={t("darkMode")}
      title={t("darkMode")}
      onClick={toggle}
      className={cn("flex min-h-10 cursor-pointer items-center gap-3 self-center", className)}
    >
      <span aria-hidden className="flex h-6 w-11 flex-none rounded-full border border-current/50 p-0.5">
        <span className="theme-knob grid size-[1.125rem] place-items-center rounded-full bg-current">
          {/* The knob is filled with the text colour, so the icon takes the background colour. */}
          <Sun className={cn("theme-sun size-3", labelled ? "text-ink" : "text-page")} />
          <Moon className={cn("theme-moon size-3", labelled ? "text-ink" : "text-page")} />
        </span>
      </span>
      {labelled && <span className="text-sm">{t("darkMode")}</span>}
    </button>
  );
}
