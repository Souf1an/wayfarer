import type { ImageKey } from "./images";

export const navItems = [
  { key: "home", href: "/", number: "01", image: "heroPeaks" },
  { key: "experiences", href: "/experiences", number: "02", image: "saharaCaravan" },
  { key: "destinations", href: "/destinations", number: "03", image: "vernazza" },
  { key: "about", href: "/about", number: "04", image: "kasbah" },
  { key: "journal", href: "/journal", number: "05", image: "kyotoStreet" },
  { key: "contact", href: "/contact", number: "06", image: "atoll" },
] as const satisfies readonly { key: string; href: string; number: string; image: ImageKey }[];
