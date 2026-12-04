import { Parallax } from "@/components/motion/motion";
import { Photo } from "@/components/ui/photo";
import type { ImageView } from "@/content/types";

/** Opening spread shared by inner pages: ruled title block above a wide photograph. */
export function PageHeader({ title, intro, image }: { title: string; intro: string; image?: ImageView }) {
  return (
    <header>
      <div className="grid border-b lg:grid-cols-12">
        <h1 className="display gutter pb-8 pt-16 text-[clamp(2.7rem,6.8vw,8rem)] lg:col-span-8 lg:pb-12 lg:pt-28 rtl:leading-[1.3]">{title}</h1>
        <div className="gutter pb-10 lg:col-span-4 lg:flex lg:items-end lg:border-s lg:pb-12 lg:pt-12">
          <p className="lead">{intro}</p>
        </div>
      </div>
      {image && (
        <Parallax className="relative h-[46svh] min-h-72 border-b lg:h-[68svh]">
          <Photo image={image} sizes="100vw" preload />
        </Parallax>
      )}
    </header>
  );
}
