"use client";

import { useState } from "react";
import { PackageDialog } from "@/components/experiences/package-dialog";
import { PackageTile } from "@/components/experiences/package-tile";
import type { PackageView } from "@/content";

const layout = [
  { span: "md:col-span-7", ratio: "aspect-[4/5]" },
  { span: "md:col-span-4 md:col-start-9 md:pt-48", ratio: "aspect-[3/4]" },
  { span: "md:col-span-4 md:col-start-2", ratio: "aspect-[3/4]" },
  { span: "md:col-span-6 md:col-start-7 md:pt-32", ratio: "aspect-[5/4]" },
];

export function FeaturedExperiences({ packages }: { packages: PackageView[] }) {
  const [selected, setSelected] = useState<PackageView | null>(null);

  return (
    <>
      <ul className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12">
        {packages.slice(0, layout.length).map((item, index) => (
          <li key={item.id} className={layout[index].span}>
            <PackageTile item={item} onOpen={setSelected} ratio={layout[index].ratio} />
          </li>
        ))}
      </ul>
      <PackageDialog item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
