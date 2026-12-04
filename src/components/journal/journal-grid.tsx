"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ImageReveal } from "@/components/motion/motion";
import { Modal } from "@/components/ui/dialog";
import { Photo } from "@/components/ui/photo";
import type { ArticleView } from "@/content";
import type { ArticleId } from "@/content/types";
import { cn } from "@/lib/utils";

function Meta({ article, className }: { article: ArticleView; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-x-6 text-sm text-muted", className)}>
      <span>{article.category}</span>
      <time dateTime={article.dateIso}>{article.date}</time>
      <span>{article.readingTime}</span>
    </p>
  );
}

function OpenTitle({ article, onOpen, className, level: Heading }: { article: ArticleView; onOpen: () => void; className: string; level: "h2" | "h3" }) {
  return (
    <Heading className={cn("display", className)}>
      <button type="button" aria-haspopup="dialog" onClick={onOpen} className="cursor-pointer text-start uppercase after:absolute after:inset-0">
        {article.title}
      </button>
    </Heading>
  );
}

interface Props {
  articles: ArticleView[];
  /** "columns" is the three-up ruled strip on the home page. */
  variant: "editorial" | "columns";
  initialArticle?: ArticleId | null;
}

export function JournalGrid({ articles, variant, initialArticle }: Props) {
  const t = useTranslations("journal");
  const [selected, setSelected] = useState<ArticleView | null>(articles.find((a) => a.id === initialArticle) ?? null);
  const [shown, setShown] = useState(selected);
  if (selected && selected !== shown) setShown(selected);

  return (
    <>
      {variant === "columns" ? (
        <ul className="mt-14 grid border-y lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.id} className="zoom-parent gutter relative flex flex-col gap-8 border-b py-10 last:border-b-0 lg:border-b-0 lg:border-e lg:px-8 lg:last:border-e-0">
              <OpenTitle article={article} onOpen={() => setSelected(article)} className="d-s lg:min-h-[5.5em]" level="h3" />
              <div className="zoom relative aspect-[4/3] overflow-hidden">
                <Photo image={article.image} sizes="(min-width: 64rem) 30vw, 100vw" />
              </div>
              <p>{article.intro}</p>
              <Meta article={article} className="mt-auto" />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid lg:grid-cols-12">
          {articles.map((article, index) => {
            const feature = index === 0;
            const span = ["lg:col-span-12", "lg:col-span-7 lg:border-e", "lg:col-span-5", "lg:col-span-4 lg:border-e", "lg:col-span-4 lg:border-e", "lg:col-span-4"][index];
            return (
              <li key={article.id} className={cn("zoom-parent gutter relative border-b py-12", span, feature && "lg:grid lg:grid-cols-12 lg:items-end lg:gap-12")}>
                <ImageReveal className={cn("zoom relative", feature ? "aspect-[4/3] lg:col-span-8 lg:aspect-[3/2]" : index < 3 ? "aspect-[4/3] lg:aspect-auto lg:h-[30rem]" : "aspect-[4/5]")}>
                  <Photo image={article.image} sizes={feature ? "(min-width: 64rem) 65vw, 100vw" : "(min-width: 64rem) 45vw, 100vw"} eager={feature} />
                </ImageReveal>
                <div className={cn("mt-6", feature && "lg:col-span-4 lg:mt-0")}>
                  <Meta article={article} />
                  <OpenTitle article={article} onOpen={() => setSelected(article)} className={cn("mt-3", feature ? "d-m" : "d-s")} level="h2" />
                  <p className="mt-4 max-w-lg">{article.intro}</p>
                  <p aria-hidden className="mt-5 text-sm underline underline-offset-4">{t("read")}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {shown && (
        <Modal
          open={selected !== null}
          onClose={() => {
            setSelected(null);
            if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
          }}
          title={shown.title}
          closeLabel={t("close")}
          className="lg:inset-x-[14vw]"
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain" tabIndex={0}>
            <div className="relative h-[40svh] min-h-60">
              <Photo image={shown.image} sizes="(min-width: 64rem) 72vw, 100vw" eager />
            </div>
            <article className="mx-auto max-w-2xl px-6 py-12">
              <Meta article={shown} />
              <h2 className="display d-m mt-4">{shown.title}</h2>
              <p className="mt-6 border-b pb-8 text-xl leading-relaxed text-muted">{shown.intro}</p>
              {shown.body.map((section, i) => (
                <section key={section.heading ?? i} className="mt-8">
                  {section.heading && <h3 className="display d-s mb-4">{section.heading}</h3>}
                  {section.paragraphs.map((paragraph, j) => (
                    <p key={paragraph} className={cn("mb-5 text-[1.075rem] leading-8", i === 0 && j === 0 && "dropcap")}>
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </article>
          </div>
        </Modal>
      )}
    </>
  );
}
