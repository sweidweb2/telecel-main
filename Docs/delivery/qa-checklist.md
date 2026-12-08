# QA checklist and defect log (RFQ §05, gate 06)

Status: ✅ checked · 🟡 checked locally, repeat on staging · ⬜ to do on staging · ⛔ blocked.

## Content (P0)

| Check | Status | How |
| --- | --- | --- |
| Every approved string matches the text pack | ✅ | `constants/text-pack.test.ts`, page catalogue tests |
| Sitemap matches §02; no extra public pages | ✅ | `constants/site-nav.ts`; legal pages are footer-only |
| Pillar order and sub-services | ✅ | `constants/service-pillars.ts` tests |
| "Telecel AI" renamed | ✅ | Name not present |
| No invented metrics, logos, partners, customers | ✅ | Proof uses the five approved labels; holds hidden in production |
| Held content hidden in production (`showHeld`) | 🟡 | Check on the production build |

## Navigation

| Check | Status |
| --- | --- |
| Header persistent; hides on scroll down, returns on scroll up and on keyboard focus | ✅ |
| Mega menu opens on hover, chevron, Enter/Space/↓; Escape closes and returns focus | ✅ |
| Page dims behind an open menu | ✅ |
| Mobile drawer opens, closes on link, Escape and route change | ✅ |
| Active, hover and focus states visible | ✅ |
| Talk to Sales reachable in ≤ 2 steps from every page | ✅ |

## Responsive (1440, 1920, 768–1024, 375/390/430)

| Check | Status |
| --- | --- |
| No clipped headlines or horizontal scroll at 390 and 1440 | ✅ |
| 1920, 1024, 768, 430, 375 | ⬜ |
| Real phones (iOS Safari, Android Chrome) | ⬜ |

## Forms and lead routing

| Check | Status |
| --- | --- |
| Validation messages for every field | ✅ |
| Success state shows the approved confirmation | ✅ |
| Consent required and stored with version | ✅ |
| Rate limits per IP and email | ✅ (unit tests) |
| Turnstile on live keys | ⛔ keys needed |
| Sales, Demo and General emails reach the right inbox | ⛔ Resend key and inboxes needed |
| Inquiry appears in Dashboard → Inquiries | ⬜ |

## CMS

| Check | Status |
| --- | --- |
| Editor saves a homepage field; it shows on the homepage | ⬜ needs a database with the new migration |
| Reset to approved restores the text | ⬜ |
| Save is in the activity log | ⬜ |
| Signed-out visitors are sent to login | ✅ |

## Motion and accessibility

| Check | Status |
| --- | --- |
| prefers-reduced-motion: no scroll animation, still globe, film poster | ✅ |
| Keyboard path through every page | ✅ homepage, menus · ⬜ inner pages full pass |
| Contrast AA (incl. white on red 4.61:1) | ✅ |
| Lighthouse accessibility 96–100 | ✅ |
| Screen reader pass (NVDA / VoiceOver) | ⬜ |

## SEO and analytics

| Check | Status |
| --- | --- |
| Approved titles and descriptions, H1/H2 order | ✅ |
| Canonical, Open Graph image, schema, sitemap.xml, robots | ✅ |
| Staging: robots disallow all + password | ✅ (`NEXT_PUBLIC_ALLOW_INDEXING=false`, `STAGING_BASIC_AUTH`) |
| GA4 events fire after consent, with no form values | ⛔ GA4 ID needed |
| Redirects from old URLs | ⛔ old URL list needed |

## Performance

| Check | Status |
| --- | --- |
| LCP ≤ 2.5 s, CLS ≤ 0.1 on mobile | 🟡 met on every page except the homepage first visit (intro) |
| Offscreen images lazy-loaded; globe script loads when idle | ✅ |

## Defect log

| # | Found | Issue | Severity | Status |
| --- | --- | --- | --- | --- |
| 1 | 8 Dec | Menu scrim 0px tall under the hide-on-scroll header | High | Fixed |
| 2 | 8 Dec | Lead Cloud card empty after the art change | Medium | Fixed |
| 3 | 8 Dec | Switchboard overflow at 390px | Medium | Fixed |
| 4 | 8 Dec | White-on-red card text at 3.95:1 | Medium | Fixed (4.61:1) |
| 5 | 8 Dec | Header could hide while holding keyboard focus | Medium | Fixed |
| 6 | 8 Dec | First-visit intro pushes homepage LCP to 8.2 s and CLS to 0.24 | High | Accepted: intro kept by decision (8 Dec); first visit only |
| 7 | 8 Dec | Homepage globe script blocked the main thread for ~1 s | Medium | Fixed (loads when idle) |
