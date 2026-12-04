import { brand } from "@/content/brand";
import { cn } from "@/lib/utils";

/** The wordmark stays in Latin capitals in every language. */
export function Logo({ className }: { className?: string }) {
  return (
    <span dir="ltr" lang="en" className={cn("font-[family-name:var(--font-bodoni)] leading-none tracking-[0.18em]", className)}>
      {brand.name}
    </span>
  );
}
