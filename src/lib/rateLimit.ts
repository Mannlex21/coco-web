// Límite simple por IP y por «cubeta» (en memoria: en serverless es por instancia, y alcanza contra abuso casual).
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;

export function limited(bucket: string, ip: string, max = 5): boolean {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
