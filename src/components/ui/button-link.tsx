import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function ButtonLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={cn("btn", className)} {...props}>
      <span>{children}</span>
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}
