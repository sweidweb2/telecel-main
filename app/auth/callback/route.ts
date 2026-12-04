import { NextResponse, type NextRequest } from "next/server";

import { loginPath } from "@/constants/routes";
import { createAuthAuditor } from "@/lib/auth-audit-throttle";
import { completeLinkSignIn } from "@/lib/auth-handshake";
import { clientIp } from "@/lib/client-ip";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/server";

/**
 * OAuth (Google) PKCE return. Unknown Google accounts are rejected by Supabase
 * when signups are disabled and arrive here with `error` params instead of a
 * `code`. Accounts without a CMS role are signed out by requireStaff().
 * During maintenance only active admins keep the new session.
 * Audit/error writes are throttled per IP; no activity rows without a code.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeRedirectPath(searchParams.get("next"));

  if (code) {
    const { audit, logError } = createAuthAuditor(await clientIp());
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return completeLinkSignIn({
        request,
        audit,
        userId: data.user?.id ?? null,
        summary: { method: "oauth" },
        next,
      });
    }
    await audit({
      actorId: null,
      action: "sign_in_failed",
      entityType: "auth",
      summary: { method: "oauth", code: error.code ?? null },
    });
    console.error(
      "[auth] OAuth code exchange failed",
      error.code ?? error.message,
    );
    await logError({
      severity: "error",
      source: "auth.callback.exchangeCodeForSession",
      code: error.code ?? null,
      message: error.message,
    });
  } else if (searchParams.get("error")) {
    // No code: no activity row, and the app_errors write is IP-throttled.
    const { logError } = createAuthAuditor(await clientIp());
    const providerError =
      searchParams.get("error_description") ??
      searchParams.get("error") ??
      "OAuth provider error";
    console.error(
      "[auth] OAuth provider error",
      searchParams.get("error_code"),
    );
    await logError({
      severity: "error",
      source: "auth.callback.provider",
      code: searchParams.get("error_code"),
      message: providerError,
    });
  }

  return NextResponse.redirect(
    new URL(loginPath({ reason: "auth-error" }), request.url),
  );
}
