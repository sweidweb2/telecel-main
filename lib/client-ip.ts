import "server-only";

import { headers } from "next/headers";

/**
 * Best-effort client IP. Prefers headers the hosting platform sets itself
 * (Vercel overwrites `x-vercel-forwarded-for` / `x-real-ip`; a client cannot
 * forge them) and only then falls back to the first `x-forwarded-for` hop,
 * which is spoofable on platforms that append instead of overwrite.
 */
export async function clientIp(): Promise<string> {
  const headerStore = await headers();
  return (
    headerStore.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}
