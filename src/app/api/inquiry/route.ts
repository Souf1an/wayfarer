import { sendInquiry } from "@/lib/email/send";
import { fieldErrors, inquirySchema } from "@/lib/inquiry-schema";
import { rateLimited } from "@/lib/rate-limit";

const MAX_BODY = 10_000;

function originHost(origin: string) {
  try {
    return new URL(origin).host;
  } catch {
    return null;
  }
}

function fail(status: number, error: string, fields?: object) {
  return Response.json({ ok: false, error, fields }, { status });
}

export async function POST(request: Request) {
  // Reject cross-site form posts.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && originHost(origin) !== host) return fail(403, "rejected");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "rejected");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(`inquiry:${ip}`, 8)) return fail(429, "rate_limited");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "rejected");

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return fail(400, "rejected");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "rejected");
  }

  // Spam traps: a hidden field that people leave empty, and a minimum fill time.
  if (body.website || typeof body.elapsed !== "number" || body.elapsed < 2500) return fail(400, "rejected");

  const result = inquirySchema.safeParse(body);
  if (!result.success) return fail(400, "summary", fieldErrors(result.error));

  const locale = typeof body.locale === "string" && /^(fr|en|ar)$/.test(body.locale) ? body.locale : "fr";
  const outcome = await sendInquiry(result.data, locale);
  if (outcome === "not_configured") return fail(503, outcome);
  if (outcome === "delivery_failed") return fail(502, outcome);
  return Response.json({ ok: true });
}
