# Plan: build to the approved TGS text pack and developer brief

Source: `telecelglobalwebsite.zip` (30 Oct 2026)
- **TGS – Web Developed Brief** (8 pp): controls design, components, motion, film, QA.
- **TGS – Web Content and Sitemap** (16 pp): the approved copy. It is the single source of truth: verbatim, no rewrites, no reordering, no new pages.
- **Logos**: horizontal and stacked lockups (PNG and PDF).

## What the brief changes for us

| Rule in the brief | Where we stand today | Action |
| --- | --- | --- |
| Approved copy verbatim on every page (headlines, intros, CTAs, SEO) | Homepage, pillar heroes, solution and use-case lines are our own wording (`PILLAR_LINE`, `constants/hero-lines.ts`, "Plug in who you are", "What we sell, in five lines", "Run by people…") | Replace all of it with pack copy |
| Pillar order: Cloud, Cyber, IoT, Network, Interactions (voice last) | Homepage reorders to IVM first (`HOME_ORDER`) | Restore the approved order |
| Homepage sections in approved order (see below) | Different set and order | Rebuild the homepage section list |
| Sub-services as approved (e.g. IPLC & Ethernet, NaaS, SD-WAN & SD-LAN; IoT and Interactions have 9 and 17 detailed items) | Shorter provisional list in `constants/service-pillars.ts` | Load the full approved list and descriptions |
| Hero = silent looping film behind live HTML headline and CTAs, with poster and reduced-motion fallback | Dotted globe with continents | Film slot with poster now; the globe goes, because the brief rules out globes and geography-led heroes |
| Global-first visuals; no continent, map or flag motifs | Globe shows real continents | Same as above |
| Brand red #E32526, greys #DADADA and #706F6F, charcoal; Century Gothic-style type | Red #E51B23; Jost (geometric, fits) | Switch tokens to #E32526 and add the greys |
| Two homepage style frames: A "Global Business Architecture" (white-led, preferred) and B "Connectivity Command" (dark) | Ours is close to B | Build A and keep B as the fallback, same content |
| No invented metrics, logos, partners, news or cases; approval holds for flagged items | Respected | Add explicit hold flags (below) |
| Official logo | Text fallback (artwork missing locally) | Add the lockups to `public/brand/` (git-ignored) |

## Approved homepage, in order

1. **Hero**: eyebrow "TELECEL GLOBAL"; H1 "One managed platform for international connectivity and digital services."; subline; service line; CTAs Explore Services and Talk to Sales.
2. **Customer challenge**: "Move faster with one accountable technology partner." plus a simple "one managed relationship" graphic.
3. **Five pillar cards**: "International capability. One managed experience." Approved copy and "Explore …" CTAs.
4. **Five outcomes**: "Built around how your business grows." Hover or tap reveal.
5. **Four buyer pathways**: "Designed for the decisions you need to make." This is where the patch panel can live, using approved copy only.
6. **Delivery model**: "From complexity to execution." Connect, Orchestrate, Deliver, Monitor, Optimize.
7. **Proof and differentiation**: "Built on operator experience. Designed for international growth." Non-numeric proof labels only.
8. **Why Telecel Global**: the five approved reasons.
9. **Final CTA and form**: "Ready to connect the next opportunity?" Talk to Sales and Request a Demo, plus the approved confirmation text. "Connecting Energies" used once, as the closing line.

## Holds: build them, keep them unpublished until cleared

- Cloud: Data Platform and Edge Platform copy.
- Cyber: no certifications, 24/7 SOC, response times or coverage.
- IoT: Fintech, Travel eSIM, Smart City and Industrial IoT pending product-owner sign-off.
- Network: no route or country counts, no performance or availability claims.
- Interactions: Google, TikTok, Alibaba and Apple names and partner language pending Ali.
- Partners & Ecosystem page; Case Studies; leadership bios.
- "Telecel AI" is renamed to "Telecel Research & Development". It does not appear in the codebase today.

## Sitemap gaps

- **Platform**: "How We Work" as an anchored section on /platform (a sub-page only if wanted).
- **Why Telecel Global**: Our Approach and Global Reach as anchored sections; Leadership already exists; Partners & Ecosystem behind a hold.
- **Contact**: routing categories gain "Partnership / Other"; field order follows the pack.

## Sequence (the brief's gates)

1. **Source lock**: approved copy into one typed content module (`constants/content/`), with a check script that confirms every approved string renders and nothing else is invented.
2. **Brand**: logos, #E32526, greys, favicon.
3. **Homepage A**: rebuild to the approved section order; keep the motion we like (platform layers, delivery packet, glyphs, patch panel as the buyer module).
4. **Homepage B**: dark variant with the same content, for the client to choose.
5. **Remaining pages**: Platform (the brief asks for the five layers as one model with animated data paths, which our stack already does), five pillars, four solutions, six use cases, Why, Insights, Contact, all with approved SEO fields.
6. **Hero film**: storyboard and specs are in the brief (22 s loop, 16:9 plus 9:16, poster, no baked text). Production is outside the codebase, so we build the slot, poster and fallbacks.
7. **QA**: breakpoints 375/390/430/768/1024/1440/1920, WCAG 2.2 AA, LCP ≤ 2.5 s, CLS ≤ 0.1, GA4 events, form delivery (needs Turnstile and SMTP keys), staging noindex.
8. **Return package**: staging URL, sitemap inventory, blocked-claims register, change log.

## Status (29 Nov 2026)

Done
- Source lock: `constants/text-pack.ts` holds the approved copy, including the sitemap sub-services per pillar (`SITEMAP_SERVICES`) and the brand idea. `constants/text-pack.test.ts` checks every string verbatim against the local pack, that each approved service sits under exactly one sitemap entry, and that every solution route and use-case service links to a real pillar module (skips where the confidential pack is absent).
- Page audit (dev and production builds): every visible sentence on the public pages comes from the pack. The only other text is form/UI chrome (field placeholders, consent, buttons, skip link) and the dev/staging-only held objects.
- SEO: approved meta titles and descriptions on home and the five pillars, used once (no doubled "— Telecel Global"); other pages use their pack title and intro. Canonicals, Open Graph, XML sitemap, Organization/WebSite JSON-LD (approved About text only). Staging noindex via `NEXT_PUBLIC_ALLOW_INDEXING=false` (robots.txt + meta), and Vercel previews are never indexed.
- Brand: official lockups, reversed lockup and favicons via `npm run brand:pack`; red #E32526; greys #DADADA / #706F6F. Header logo 44px (mobile) / 52px (desktop) so "Global Services" stays legible. "Connecting Energies" appears once, in the footer, as the closing brand line.
- Navigation (brief §02, §05): seven items plus Talk to Sales; Home via the logo; the public Login link removed (staff use /login). Keyboard-operable mega menu (hover, chevron button, ArrowDown, Escape returns focus) with the approved second level; Services shows each pillar's sitemap sub-services. Insights → News; Case Studies and Partners & Ecosystem only in dev/staging.
- Pillar pages: detailed approved services grouped under the sitemap sub-service titles as anchored modules, with a sticky index.
- Solutions and use cases: approved routes link to the matching pillar module.
- Form: pack field labels (Name, Company, Role, Email, Country, Area of interest, Business need, Preferred contact method); Talk to Sales / Request a Demo choice; approved confirmation as the success state.
- GA4 (brief §05): consent-aware, loads only with `NEXT_PUBLIC_GA_ID` and consent. Events: service_card_click, cta_click, form_start, form_validation_error (field names only), generate_lead, video_visible. No form values are sent.
- Hero film slot: `components/marketing/home/hero-film.tsx` (16:9 + 9:16 sources, poster, autoplay muted playsinline loop, pause control, poster-only under reduced motion, copy-safe scrim, visibility event). Turn on with `NEXT_PUBLIC_HERO_FILM=true` once the files are in `public/film/`; the globe shows until then.
- Case Studies: hidden in production (404, noindex); template slot in staging.

Open
- Route A (white-led) homepage frame for the client to compare against the current dark route.
- Hero film production (outside the codebase). Files expected: `hero-16x9.mp4`, `hero-16x9.webm`, `hero-9x16.mp4`, `hero-poster.jpg`, `hero-poster-9x16.jpg`.
- Sign-off needed: the globe conflicts with the brief's "no stock globe / geography-led" rule; the first-visit "Connecting you" intro delays the first-viewport headline the brief asks for.
- Keys: Turnstile and SMTP (form cannot submit until set), GA4 measurement ID.
- Redirects for changed URLs: need the list of current telecelglobal.com URLs.
- Lighthouse/LCP/INP measurement on a production-like host; screen-reader pass.

## UI/UX pass (30 Nov 2026)

Council review (Claude Opus, Claude Sonnet, Codex), 9 rounds, overall score per round:

| Reviewer | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Opus | 5 | 6.5 | 7.3 | 8.0 | 8.4 | 8.7 | 8.9 | 8.9 | 9.0 |
| Claude Sonnet | 5.5 | 7.2 | 7.7 | 8.2 | 8.6 | 8.8 | 8.9 | 9.0 | 9.2 |
| Codex | 5.5 | 7 | 7.6 | 8.6 | 8.8 | 8.9 | 9.0 | 8.9 | 9.0 |

- Homepage: the hero globe flies on scroll (desktop, motion allowed) and lands as the hub of the "one managed relationship" diagram; the red connectors draw on touchdown. Phones and reduced motion show a still render of the same globe.
- Five-card grids replaced (outcomes as rows, Why as open columns); delivery model on a light ground; final CTA as a night section with the form.
- Mega menu (Services panel + compact dropdowns), full-screen night mobile menu, four-column footer, one red closing band on every inner page.
- Mono labels and pillar codes removed; Insights, Why and Platform on the shared inner-page system.

## Post-merge pass (8 Dec 2026)

After merging the teammate's raster service art and hide-on-scroll header, two more council rounds:

| Reviewer | R10 | R11 |
| --- | --- | --- |
| Claude Opus | 9.0 | 9.2 |
| Claude Sonnet | 9.2 | 9.4 |
| Codex | 8.8 | 9.1 |

- Cloud lead card shows its art on a white disc; section backgrounds alternate again; the proof section pairs the copy with the connectivity diorama.
- Header: menu scrim restored (no `will-change` on the header); it never hides while holding keyboard focus.
- Switchboard fits at 390px and announces the connected services; card links are named by their titles; Cloud body text at 4.61:1.
- Open: Turnstile keys in deployment before launch.

## Blocked claims and content register

| Item | Source control | Status in build |
| --- | --- | --- |
| Cloud: Data Platform, Edge Platform | Product scope and claims to confirm | Not in the build |
| Cyber: certifications, 24/7 SOC, response times, coverage | Technical team to confirm | Not in the build |
| IoT: Remote & Industrial Monitoring, Smart City, Fintech, Travel eSIM | Product-owner confirmation | Staging only ("Pending approval"); hidden in production |
| Network: route/country counts, performance, direct-connect, availability | Validate before publication | Not in the build |
| Interactions: Google, TikTok, Alibaba (A2P), Apple, Google (P2A); partner language and logos | Naming clearance | Not in the build |
| Partners & Ecosystem names, logos, descriptions | Legal and commercial clearance | Section staging only; hidden in production |
| Customer references, testimonials, scale figures, partner logos | Formal approval | Not in the build; proof uses the five approved non-numeric labels |
| Leadership biographies | Leadership workstream | Page shows approved headline and intro only |
| Case studies | Customer approval | Route 404 in production; staging template slot |
| Interactive explainer objects (pillar, use-case wiring, engagement) | Their explanatory text is not in the pack | Staging only |
| "Telecel AI" → "Telecel Research & Development" | Rename only | The old name does not occur in the site |
