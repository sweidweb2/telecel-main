import { existsSync } from "node:fs";
import nextEnv from "@next/env";
const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());
const env = process.env;
const missing = [];
function check(label, ok) {
  console.log(ok ? "OK" : "MISSING", label);
  if (!ok) missing.push(label);
}
for (const key of [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET",
  "RESEND_API_KEY",
  "INQUIRY_EMAIL_SALES",
  "INQUIRY_EMAIL_FROM",
  "NEXT_PUBLIC_GA_ID",
  "CRON_SECRET",
])
  check(key, Boolean(env[key]?.trim()));
const url = env.NEXT_PUBLIC_SITE_URL;
check(
  "Public HTTPS origin",
  URL.canParse(url) && new URL(url).protocol === "https:",
);
check(
  "Turnstile includes site hostname",
  URL.canParse(url) &&
    env.TURNSTILE_HOSTNAMES?.split(",")
      .map((h) => h.trim())
      .includes(new URL(url).hostname),
);
if (process.argv.includes("--staging")) {
  check(
    "Private staging",
    Boolean(env.STAGING_BASIC_AUTH) &&
      env.NEXT_PUBLIC_ALLOW_INDEXING === "false",
  );
} else {
  check("Held content disabled", env.NEXT_PUBLIC_SHOW_HELD_CONTENT !== "true");
  check(
    "Public indexing",
    env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && !env.STAGING_BASIC_AUTH,
  );
}
for (const file of [
  "hero-16x9.mp4",
  "hero-16x9.webm",
  "hero-9x16.mp4",
  "hero-poster.jpg",
  "hero-poster-9x16.jpg",
  "hero-still.jpg",
  "hero-still-9x16.jpg",
])
  check(file, existsSync("public/film/" + file));
console.log(
  missing.length,
  "outstanding checks. Configuration only. Verify delivery, analytics and approvals separately.",
);
if (missing.length) process.exitCode = 1;
