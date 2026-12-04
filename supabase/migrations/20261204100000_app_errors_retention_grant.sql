-- The daily backup cron prunes app_errors older than 90 days (service role).
-- app_errors is operational noise, not an audit trail; audit_log stays append-only.
grant delete on table public.app_errors to service_role;
