/** Fictional business details. Replace before any real-world use. */
export const brand = {
  name: "WAYFARER",
  tagline: "Go beyond the expected.",
  email: "hello@wayfarer.example",
  // 01 99 00 xx xx is a French range reserved for fiction.
  phone: "+33 1 99 00 12 34",
  phoneHref: "tel:+33199001234",
} as const;

// Platform home pages: no real account is claimed. Swap in profile URLs.
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "Pinterest", href: "https://www.pinterest.com/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
