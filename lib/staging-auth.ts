/**
 * Staging protection (developer brief §05: "staging noindex/auth
 * protection"). When STAGING_BASIC_AUTH is "user:password", every request
 * must carry matching HTTP Basic credentials. Production leaves it unset.
 */

function constantTimeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

/** True when the request may pass (protection off, or credentials match). */
export function stagingAuthPasses(
  authorization: string | null,
  expected: string | undefined = process.env.STAGING_BASIC_AUTH,
): boolean {
  const want = expected?.trim();
  if (!want || !want.includes(":")) return true;
  if (!authorization?.startsWith("Basic ")) return false;
  let given = "";
  try {
    given = atob(authorization.slice(6).trim());
  } catch {
    return false;
  }
  return constantTimeEqual(given, want);
}

export const STAGING_AUTH_CHALLENGE = {
  status: 401,
  headers: {
    "WWW-Authenticate": 'Basic realm="Telecel Global staging", charset="UTF-8"',
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  },
} as const;
