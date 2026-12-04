"use client";

import { useTranslations } from "next-intl";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <div className="gutter section min-h-[70svh]">
      <h1 className="display d-l">{t("title")}</h1>
      <p className="lead mt-6">{t("text")}</p>
      <button type="button" onClick={reset} className="btn mt-10">{t("retry")}</button>
    </div>
  );
}
