"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { fieldErrors, inquirySchema, UNDECIDED, type InquiryField } from "@/lib/inquiry-schema";

type Errors = Partial<Record<InquiryField, string>>;
const SERVER_ERRORS = ["summary", "not_configured", "delivery_failed", "rate_limited", "rejected"] as const;
type FormError = (typeof SERVER_ERRORS)[number] | "network";

export function InquiryForm({ packages, initialPackage }: { packages: { id: string; name: string }[]; initialPackage: string }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<FormError | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const startedAt = useRef(0);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Time the first fill only, so a quick retry after an error is not taken for a bot.
    if (status === "idle" && !startedAt.current) startedAt.current = Date.now();
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = inquirySchema.safeParse(data);
    setFormError(null);

    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      setFormError("summary");
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale, elapsed: Date.now() - startedAt.current }),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        setStatus("sent");
        return;
      }
      setErrors(result.fields ?? {});
      setFormError(SERVER_ERRORS.find((code) => code === result.error) ?? "delivery_failed");
    } catch {
      setFormError("network");
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border-y py-12">
        <h3 className="display d-m">{t("successTitle")}</h3>
        <p className="lead mt-4">{t("successText")}</p>
        <button type="button" className="btn mt-8" onClick={() => setStatus("idle")}>{t("another")}</button>
      </div>
    );
  }

  const a11y = (name: InquiryField, hintId?: string) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [errors[name] && `${name}-error`, hintId].filter(Boolean).join(" ") || undefined,
  });

  function field(name: InquiryField, control: ReactNode, extra?: { hint?: ReactNode; wide?: boolean; optional?: boolean }) {
    return (
      <div className={extra?.wide ? "sm:col-span-2" : undefined}>
        <label htmlFor={name} className="text-sm font-medium">
          {t(`fields.${name}`)}
          {extra?.optional && <span className="font-normal text-muted"> ({t("fields.optional")})</span>}
        </label>
        {control}
        {extra?.hint}
        {errors[name] && <p id={`${name}-error`} className="mt-2 text-sm text-alert">{t(`errors.${name}`)}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {field("name", <input {...a11y("name")} className="field" type="text" autoComplete="name" required maxLength={100} />)}
      {field("email", <input {...a11y("email")} className="field text-start" dir="ltr" type="email" autoComplete="email" required maxLength={254} />)}
      {field(
        "package",
        <select {...a11y("package")} className="field cursor-pointer" defaultValue={initialPackage} required>
          <option value="" disabled>{t("fields.packagePlaceholder")}</option>
          {packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          <option value={UNDECIDED}>{t("fields.undecided")}</option>
        </select>,
        { wide: true },
      )}
      {field("dates", <input {...a11y("dates", "dates-hint")} className="field" type="text" required maxLength={120} />, {
        hint: <p id="dates-hint" className="mt-2 text-sm text-muted">{t("fields.datesHint")}</p>,
      })}
      {field("travellers", <input {...a11y("travellers")} className="field" type="number" inputMode="numeric" min={1} max={12} defaultValue={2} required />)}
      {field("message", <textarea {...a11y("message")} className="field min-h-32 resize-y" maxLength={2000} />, { wide: true, optional: true })}

      <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <p role="alert" className={formError ? "mb-6 border-s-2 border-alert ps-4 text-alert" : undefined}>
          {formError && t(`errors.${formError}`)}
        </p>
        <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={status === "sending"}>
          <span>{status === "sending" ? t("sending") : t("submit")}</span>
          {status === "sending" ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <ArrowRight aria-hidden className="size-4" />}
        </button>
      </div>
    </form>
  );
}
