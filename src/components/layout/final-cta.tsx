import { Parallax, Reveal } from "@/components/motion/motion";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import type { ImageView } from "@/content/types";

interface Props {
  title: string;
  text?: string;
  image: ImageView;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}

export function FinalCta({ title, text, image, primary, secondary }: Props) {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center border-b text-center text-ivory">
      <Parallax className="absolute inset-0 bg-ink">
        <Photo image={image} sizes="100vw" />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-ink/55" />
      <Reveal className="gutter relative py-24">
        <h2 className="display d-xl mx-auto max-w-[12ch]">{title}</h2>
        {text && <p className="lead mx-auto mt-8">{text}</p>}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={primary.href} className="btn-solid btn-light">{primary.label}</ButtonLink>
          {secondary && <ButtonLink href={secondary.href} className="btn-light">{secondary.label}</ButtonLink>}
        </div>
      </Reveal>
    </section>
  );
}
