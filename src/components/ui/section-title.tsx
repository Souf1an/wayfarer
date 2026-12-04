import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/motion";
import { cn } from "@/lib/utils";

export function SectionTitle({ title, children, className }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <Reveal className={cn("flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between", className)}>
      <h2 className="display d-l max-w-[14ch]">{title}</h2>
      {children}
    </Reveal>
  );
}
