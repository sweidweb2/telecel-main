# Delivery pack (RFQ §06 Delivery, §10 Gates)

What the brief asks us to hand back, where each piece lives, and what is complete or blocked. Updated 12 Dec 2026.

## Gate status (§10)

| Gate | Status | Evidence |
| --- | --- | --- |
| 01 Source lock | Done | All copy from `constants/text-pack.ts`, checked by `constants/text-pack.test.ts`; sitemap in `constants/site-nav.ts`; "Telecel AI" does not occur. |
| 02 Creative decision | Route A recommended, second style frame pending | See "Creative route" below. Hero frames are the live homepage (desktop 1440, mobile 390). |
| 03 Component system | Done | Header, mega menu, mobile menu, hero, pillar cards, buyer switchboard, outcomes, delivery strip, proof, CTA band, footer, contact form (`components/`). |
| 04 Full build | Local build checked, staging verification pending | Every sitemap page with live links; SEO fields, schema, sitemap.xml, robots, canonicals; GA4 events wired. |
| 05 Film delivery | Review version in place, Full HD and approval pending | Player ready (`components/marketing/home/hero-film.tsx`): muted loop, pause control, poster, 9:16 mobile source, reduced-motion still. It is the default hero and always runs. Replace the files in `public/film/` under the same names for the Full HD version. |
| 06 Internal QA | In progress | [qa-checklist.md](qa-checklist.md) and the defect log in it. |
| 07 Final review | Not started | [sign-off.md](sign-off.md), signed by the authorized stakeholders. |

## Return package

| Item | Where |
| --- | --- |
| Staging URL | Confirm at deployment (protected by `STAGING_BASIC_AUTH`, not indexed). |
| Sitemap inventory | `constants/site-nav.ts`, `constants/marketing-pages.ts`, `/sitemap.xml`. |
| Design link | The staging site is the design of record; no separate Figma file. |
| Motion previews | [Seven-shot storyboard](film-storyboard.html) and [Platform interaction study](platform-concept.html). The production film remains pending. |
| CMS mapping | [cms-field-map.md](cms-field-map.md). |
| Blocked claims and content | `Docs/plans/tgs-approved-pack-plan.md` → "Blocked claims and content register". |
| Change log | Git history on `dev`; UI review scores in the plan doc. |
| Launch and rollback | [launch-runbook.md](launch-runbook.md). |

## Creative route

**Recommended: Route A, Global Business Architecture.** White-led pages with large geometric type, red signal lines and one dark data moment (the night hero, with a fiber still while the film is pending). It explains the service model fastest and is the easiest to extend.

**Fallback: Route B, Connectivity Command.** The same pages with the charcoal grounds carried further (night hero, night buyer switchboard, night closing section). The building blocks already support it: the switchboard and hero have night variants. It is more dramatic but darker for long reading.

Both use the same approved copy and sitemap.

## Historical measurements before the redesign (§05)

Measured on a local production build, mobile 390px, 4× CPU slowdown and slow 4G:

| Page | LCP | CLS | Blocking time |
| --- | --- | --- | --- |
| Home (intro already seen) | 1.4 s | 0 | 0.1–0.9 s while the globe loads after idle |
| Home (first visit, intro plays) | 8.2 s | 0.24 | 2.9 s |
| Contact | 1.3 s | 0 | 0.25 s |
| Cloud & Data Centre | 1.6 s | 0 | 0.16 s |
| Platform | 1.6 s | 0 | 0.15 s |

Targets are LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms. The intro has been removed. These earlier timings do not establish current compliance. Lighthouse (mobile) scores 96–100 for accessibility, best practices and SEO. Re-measure on staging, since hosting changes TTFB.

## Release verification

Run `node scripts/check-marketing-release.mjs --staging` in staging and omit the flag for production. The script checks settings without printing their values. Use [the Platform plan](platform-plan.md) for design review only.

The inquiry mailer selects a configured service area and intent first, then the area mailbox, then the intent mailbox and finally Sales. For example, a Cloud demo looks for INQUIRY_EMAIL_CLOUD_DEMO, INQUIRY_EMAIL_CLOUD, INQUIRY_EMAIL_DEMO and INQUIRY_EMAIL_SALES, in that order. Use authorized recipients only. Validate each route in staging with synthetic data and verify dashboard storage and actual receipt. Check consent denial and acceptance in analytics, including the lead and video events. Do not send customer data for verification.
