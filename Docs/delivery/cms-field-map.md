# CMS field map (RFQ §05 CMS)

## What editors can change

| Area | Dashboard | Stored in | Who |
| --- | --- | --- | --- |
| Marketing copy and card artwork, module by module | Website content → Page content | `page_content` (one row per module) | Editors and admins |
| Insights news articles | Website content → News | `blogs` | Editors and admins |
| Inquiries (status) | Leads → Inquiries | `inquiries` | Editors and admins |
| Maintenance mode | Administration → Settings | `site_settings` | Admins |

## How page content works

- The approved text pack (`constants/text-pack.ts`) is always the default. The CMS stores only the fields an editor changed.
- Each field shows the approved wording under it once it is changed, with a "Reset to approved" control. Resetting a whole section deletes its row.
- Every save is written to the activity log: who changed it, when, and which fields.
- Changes appear on the affected pages straight away (the cache is cleared on save, with a 5-minute refresh as a fallback).
- The card selector allows only local artwork from the catalogue. Layout, section order, destinations and SEO fields stay locked. SEO stays with page metadata, so approved titles and descriptions cannot drift.

## Homepage modules

| Key | Section | Fields | Examples |
| --- | --- | --- | --- |
| `home.hero` | Hero | 6 | Eyebrow, Headline, Subline, Service line, both CTAs |
| `home.challenge` | Customer challenge | 2 | Headline, Body |
| `home.pillars` | Five service pillars | 11 | Section title; copy and CTA for each pillar |
| `home.outcomes` | Outcomes | 11 | Section title; title and copy for five outcomes |
| `home.solutions` | Buyer pathways | 9 | Section title; copy and CTA for four audiences |
| `home.delivery` | Delivery model | 11 | Section title; title and copy for five steps |
| `home.proof` | Proof and differentiation | 7 | Headline, Body, five capability labels |
| `home.why` | Why Telecel Global | 11 | Section title; title and copy for five reasons |
| `home.final` | Final call to action | 2 | Headline, Body |

The fields are generated from the text pack, so the list stays in step with the approved copy.

## Additional page modules

| Keys | Editable content |
| --- | --- |
| platform.hero and platform.layers | Hero title, heading, body, layer heading and five value statements |
| services.overview and services.[pillar] | Overview, individual heroes, introductions, detailed descriptions and closing copy |
| solutions.overview and solutions.[audience] | Overview, audience headline and intro, closing body |
| cases.overview and cases.[outcome] | Hero including both CTA labels, six headlines and summaries |
| why.overview and why.leadership | Intro, four approach points, closing copy, About and leadership introduction |
| contact.overview | Headline and introduction |
| media.cards | Local artwork selection for each of the five homepage service cards |

All modules use the existing page_content table and cache tag. Service descriptions retain their source index even when a held item is hidden. Navigation, form routing, approval state, shared taxonomy, service names and SEO stay in code. Article media remains in the news editor. Arbitrary media uploads are outside the card selector.

Test an authorized edit on staging, verify its public page, reset the field and verify the audit log. Do not use the production database for that test.
