# Launch runbook (RFQ §05 Security and Release gate)

## Environment per deployment

| Variable | Staging | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | staging URL | live domain |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | `true` |
| `STAGING_BASIC_AUTH` | `user:password` | empty |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | staging project | production project |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES` | staging hostname | live hostname |
| `RESEND_API_KEY`, `INQUIRY_EMAIL_FROM` | same domain | same domain |
| `INQUIRY_EMAIL_SALES`, `INQUIRY_EMAIL_DEMO`, `INQUIRY_EMAIL_GENERAL` | test inboxes | team inboxes |
| `NEXT_PUBLIC_GA_ID` | test property (optional) | production property |
| `CRON_SECRET`, `BACKUP_RETENTION_DAYS` | set | set |

Share real values through the password manager only. The repository is public.

## Before go-live

1. Apply database migrations (`supabase db push`), including `page_content`.
2. Submit one Sales, one Demo and one General inquiry on staging. Confirm each email reaches its inbox and each inquiry shows in the dashboard.
3. Accept analytics consent and confirm the GA4 events in DebugView. Decline and confirm nothing loads.
4. Edit and reset one homepage field.
5. Run the QA checklist rows marked ⬜.
6. Take a backup from Dashboard → Backups and download it.
7. Collect sign-off ([sign-off.md](sign-off.md)).

## Go-live

1. Point the domain and set the production variables above.
2. Add redirects for retired URLs in `constants/redirects.ts`.
3. Deploy; check `/robots.txt` allows crawling and `/sitemap.xml` lists the live domain.
4. Submit the sitemap in Google Search Console.

## Rollback

- Code: redeploy the previous deployment from the hosting dashboard (instant).
- Content: Page content → "Reset section to approved", or restore from the backup.
- Emergency: Dashboard → Settings → Maintenance mode shows a holding page to the public.
