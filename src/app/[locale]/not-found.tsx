import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="gutter section min-h-[70svh]">
      <h1 className="display d-l">{t("title")}</h1>
      <p className="lead mt-6">{t("text")}</p>
      <ButtonLink href="/" className="mt-10">{t("cta")}</ButtonLink>
    </div>
  );
}
