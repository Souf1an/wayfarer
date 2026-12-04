const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

/**
 * Best-effort, in-memory limit. It resets on restart and is per server instance,
 * so use a shared store or a platform firewall rule for a real deployment.
 */
export function rateLimited(key: string, max: number, now = Date.now()) {
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  const limited = recent.length >= max;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  return limited;
}
