import { NextResponse, type NextRequest } from "next/server";

import { loginPath } from "@/constants/routes";
import { allowSessionDuringMaintenance } from "@/data/auth";
import {
  type createAuthAuditor,
  signInOutcome,
} from "@/lib/auth-audit-throttle";

type Audit = ReturnType<typeof createAuthAuditor>["audit"];

/**
 * Shared tail of the link-based sign-ins (OAuth callback, email confirm)
 * once a session exists: apply the maintenance lockout, audit the outcome and
 * redirect. sign_in is recorded only for active profiles with a role;
 * requireStaff() signs the rest out on the next request.
 */
export async function completeLinkSignIn(options: {
  request: NextRequest;
  audit: Audit;
  userId: string | null;
  /** Audit `summary` base, e.g. `{ method: "oauth" }`. */
  summary: Record<string, unknown>;
  next: string;
}): Promise<NextResponse> {
  const { request, audit, userId, summary, next } = options;

  if (!(await allowSessionDuringMaintenance())) {
    await audit({
      actorId: userId,
      action: "sign_in_blocked",
      entityType: "auth",
      entityId: userId,
      summary: { ...summary, reason: "maintenance" },
    });
    return NextResponse.redirect(
      new URL(loginPath({ reason: "no-access" }), request.url),
    );
  }

  const outcome = await signInOutcome();
  await audit({
    actorId: userId,
    action: outcome.ok ? "sign_in" : "sign_in_blocked",
    entityType: "auth",
    entityId: userId,
    summary: outcome.ok ? summary : { ...summary, reason: outcome.reason },
  });
  return NextResponse.redirect(new URL(next, request.url));
}
