# Delivery pack (RFQ §06 Delivery, §10 Gates)

What the brief asks us to hand back, where each piece lives, and what is complete or blocked. Updated 8 Dec 2026.

## Gate status (§10)

| Gate | Status | Evidence |
| --- | --- | --- |
| 01 Source lock | Done | All copy from `constants/text-pack.ts`, checked by `constants/text-pack.test.ts`; sitemap in `constants/site-nav.ts`; "Telecel AI" does not occur. |
| 02 Creative decision | Done, route A recommended | See "Creative route" below. Hero frames are the live homepage (desktop 1440, mobile 390). |
| 03 Component system | Done | Header, mega menu, mobile menu, hero, pillar cards, buyer switchboard, outcomes, delivery strip, proof, CTA band, footer, contact form (`components/`). |
| 04 Full build | Done on staging | Every sitemap page with live links; SEO fields, schema, sitemap.xml, robots, canonicals; GA4 events wired. |
| 05 Film delivery | Waiting on film | Player ready (`components/marketing/home/hero-film.tsx`): muted loop, pause control, poster, 9:16 mobile source, reduced-motion still. Drop files in `public/film/` and set `NEXT_PUBLIC_HERO_FILM=true`. |
| 06 Internal QA | In progress | [qa-checklist.md](qa-checklist.md) and the defect log in it. |
| 07 Final review | Not started | [sign-off.md](sign-off.md), signed by the authorized stakeholders. |

## Return package

| Item | Where |
| --- | --- |
| Staging URL | Set at deployment (protected by `STAGING_BASIC_AUTH`, not indexed). |
| Sitemap inventory | `constants/site-nav.ts`, `constants/marketing-pages.ts`, `/sitemap.xml`. |
| Design link | The staging site is the design of record; no separate Figma file. |
| Motion previews | Homepage globe flight and card motion on staging; film pending. |
| CMS mapping | [cms-field-map.md](cms-field-map.md). |
| Blocked claims and content | `Docs/plans/tgs-approved-pack-plan.md` → "Blocked claims and content register". |
| Change log | Git history on `dev`; UI review scores in the plan doc. |
| Launch and rollback | [launch-runbook.md](launch-runbook.md). |

## Creative route

**Recommended: Route A, Global Business Architecture.** White-led pages with large geometric type, red signal lines and one dark data moment (the night hero, where the globe flies into the "one managed relationship" hub). It explains the service model fastest and is the easiest to extend.

**Fallback: Route B, Connectivity Command.** The same pages with the charcoal grounds carried further (night hero, night buyer switchboard, night closing section). The building blocks already support it: the switchboard and hero have night variants. It is more dramatic but darker for long reading.

Both use the same approved copy and sitemap.

## Performance (§05)

Measured on a local production build, mobile 390px, 4× CPU slowdown and slow 4G:

| Page | LCP | CLS | Blocking time |
| --- | --- | --- | --- |
| Home (intro already seen) | 1.4 s | 0 | 0.1–0.9 s while the globe loads after idle |
| Home (first visit, intro plays) | 8.2 s | 0.24 | 2.9 s |
| Contact | 1.3 s | 0 | 0.25 s |
| Cloud & Data Centre | 1.6 s | 0 | 0.16 s |
| Platform | 1.6 s | 0 | 0.15 s |

Targets are LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms. Every page meets them except the homepage's first visit, where the intro screen covers the page for about 4 seconds. Lighthouse (mobile) scores 96–100 for accessibility, best practices and SEO. Re-measure on staging, since hosting changes TTFB.
