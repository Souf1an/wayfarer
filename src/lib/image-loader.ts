/**
 * Unsplash's CDN resizes and re-encodes on request, so images are fetched from it
 * directly instead of being proxied through the Next.js optimiser.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 72));
  return url.toString();
}
