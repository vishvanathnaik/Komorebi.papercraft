/**
 * Very small in-memory rate limiter (per server instance). Good enough to slow
 * down casual spam; for serious abuse use a managed solution (see docs).
 */
const hits = new Map<string, number[]>();

export function rateLimit(request: Request, bucket: string, maxPerTenMinutes: number) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= maxPerTenMinutes) return false;
  recent.push(now);
  hits.set(key, recent);
  return true;
}
