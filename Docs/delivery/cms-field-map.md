# CMS field map (RFQ §05 CMS)

## What editors can change

| Area | Dashboard | Stored in | Who |
| --- | --- | --- | --- |
| Homepage text, module by module | Website content → Page content | `page_content` (one row per module) | Editors and admins |
| Insights news articles | Website content → News | `blogs` | Editors and admins |
| Inquiries (status) | Leads → Inquiries | `inquiries` | Editors and admins |
| Maintenance mode | Administration → Settings | `site_settings` | Admins |

## How page content works

- The approved text pack (`constants/text-pack.ts`) is always the default. The CMS stores only the fields an editor changed.
- Each field shows the approved wording under it once it is changed, with a "Reset to approved" control. Resetting a whole section deletes its row.
- Every save is written to the activity log: who changed it, when, and which fields.
- Changes appear on the live homepage straight away (the cache is cleared on save, with a 5-minute refresh as a fallback).
- Images, layout, section order and SEO fields are not editable here. SEO stays with page metadata, so approved titles and descriptions cannot drift.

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

## Not yet editable

Inner pages (Platform, the five pillars, Solutions, Use Cases, Why, Contact) still read the approved text from code. The same module system extends to them page by page.
