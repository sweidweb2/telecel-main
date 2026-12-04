import { after } from "next/server";

const FETCH_FAILURE_LOG_INTERVAL_MS = 5 * 60 * 1000;
let lastFetchFailureLogAt = 0;

/**
 * Records a maintenance-read failure to app_errors at most once per interval
 * (fail-open still applies). Lazy import keeps this module free of
 * server-only deps for the proxy/tests; never throws.
 */
export function reportMaintenanceFetchFailure(
  reason: string,
  now = Date.now(),
): boolean {
  if (now - lastFetchFailureLogAt < FETCH_FAILURE_LOG_INTERVAL_MS) return false;
  lastFetchFailureLogAt = now;
  const persist = async () => {
    try {
      const { recordAppErrorNow } = await import("@/actions/observability");
      await recordAppErrorNow({
        severity: "warning",
        source: "lib.maintenance.fetch",
        message: `Maintenance mode read failed (failing open): ${reason}`,
      });
    } catch {
      // Logging must never break the fail-open read.
    }
  };
  try {
    // Registered synchronously so the request scope keeps it alive.
    after(persist);
  } catch {
    // No request scope (tests/scripts): best-effort fire-and-forget.
    void persist();
  }
  return true;
}

/** Test/reset hook: forgets the last failure-log time. */
export function resetMaintenanceFailureLog(): void {
  lastFetchFailureLogAt = 0;
}
