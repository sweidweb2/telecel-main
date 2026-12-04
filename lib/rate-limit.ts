/**
 * In-memory sliding-window rate limiter.
 * Multi-instance serverless does not share this Map — fine for launch; upgrade later if needed.
 */

const windows = new Map<string, number[]>();

/** Hard ceiling on tracked keys so junk keys cannot grow memory unbounded. */
const MAX_KEYS = 10_000;

/** Drops expired hits; empty buckets are deleted rather than stored. */
function prune(key: string, cutoff: number): number[] {
  const prior = (windows.get(key) ?? []).filter(
    (timestamp) => timestamp > cutoff,
  );
  if (prior.length === 0) windows.delete(key);
  else windows.set(key, prior);
  return prior;
}

/** Evicts the oldest-inserted keys once the Map exceeds MAX_KEYS. */
function evictOverflow(): void {
  for (const key of windows.keys()) {
    if (windows.size <= MAX_KEYS) break;
    windows.delete(key);
  }
}

/** True when the key is already at or over the limit (does not record). */
export function isRateLimited(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): boolean {
  const prior = prune(key, now - windowMs);
  return prior.length >= limit;
}

/** Records one attempt for the key (call only after all checks pass). */
export function recordRateLimitHit(
  key: string,
  windowMs: number,
  now = Date.now(),
): void {
  const prior = prune(key, now - windowMs);
  prior.push(now);
  windows.set(key, prior);
  evictOverflow();
}

/**
 * @returns true if the action is allowed (and records this attempt)
 */
export function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): boolean {
  if (isRateLimited(key, limit, windowMs, now)) return false;
  recordRateLimitHit(key, windowMs, now);
  return true;
}

/** Test helper — clears all buckets. */
export function resetRateLimitBuckets(): void {
  windows.clear();
}
