"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/photo";
import type { DestinationView } from "@/content";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** A giant index of places; the photograph follows the name under the cursor or focus. */
export function DestinationIndex({ destinations }: { destinations: DestinationView[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-14 border-t lg:grid lg:grid-cols-[7fr_5fr]">
      <ul>
        {destinations.map((destination, index) => (
          <li key={destination.id} className="border-b">
            <Link
              href={{ pathname: "/experiences", query: { destination: destination.id } }}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="gutter flex items-center justify-between gap-5 py-4 lg:py-6"
            >
              <span className={cn("display text-[clamp(2.1rem,5.2vw,5rem)] transition-opacity duration-300", index !== active && "lg:opacity-40")}>
                {destination.country}
              </span>
              <span className="hidden text-ivory/70 sm:block lg:hidden xl:block">{destination.name}</span>
              <span className="relative size-20 flex-none lg:hidden">
                <Photo image={destination.image} sizes="5rem" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden border-s lg:block">
        <div className="sticky top-[var(--header)] h-[calc(100svh-var(--header))] max-h-full p-10">
          <div className="relative h-full">
            {destinations.map((destination, index) => (
              <div key={destination.id} aria-hidden={index !== active} className={cn("absolute inset-0 transition-opacity duration-700", index === active ? "opacity-100" : "opacity-0")}>
                <Photo image={destination.image} sizes="40vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
