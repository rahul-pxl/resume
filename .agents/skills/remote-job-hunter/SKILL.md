---
name: remote-job-hunter
description: >-
  Global remote job search, verification, deduplication, and tracker export
  workflow for Rahul Dahake. Use when searching for active remote HubSpot, CRO,
  Frontend, or Full-Stack Software Consultant jobs, checking posting eligibility,
  or updating CSV/Google Sheets job trackers.
---

# Global Remote Job Hunter Skill

Use this skill whenever the user asks to find, verify, or update remote job openings (HubSpot Developer, CRO Engineer, Growth Web Developer, or Full-Stack Consultant).

## 1. Eligibility & Priority Filter Rules

Filter and rank all discovered roles using Rahul's real eligibility (India citizen, no US/Canada work permit, targeting ₹60–80+ LPA / $70k–$95k+ USD/yr):

1. **Priority 1 — Worldwide / Work-from-Anywhere:** Fully remote roles open globally or via international Software Consultant / contractor agreements.
2. **Priority 2 — Remote-First Companies:** Distributed companies hiring internationally (verify ATS country dropdowns before marking Worldwide).
3. **Priority 3 — India-Eligible Remote:** Global or Indian employers explicitly hiring remotely in India.
4. **Priority 4 — International Freelance / Retainer Contracts:** Long-term / high-value hourly or retainer engagements (Upwork, Toptal, Freelancer, direct agencies).
5. **Exclude or Quarantine Country-Restricted Roles:** Unless explicitly requested, keep US/Canada W-2-only, EU-only, or sponsorship-ineligible roles out of the active target list (log in a separate restricted/unverified section if useful).

## 2. Role Relevance Rules

- **Include:** HubSpot CMS/Content Hub Developer, HubSpot Solutions/Integration Developer, HubSpot Technical Consultant, CRO / Experimentation Engineer, Growth/Marketing Web Developer, Full-Stack / Senior Frontend Engineer (Next.js/React/TS/Node/PHP).
- **Exclude:** Ordinary non-technical HubSpot sales, marketing, support, or basic CRM data-entry roles.
- **Flag Skill Gaps Clearly:** If a role requires heavy Clay/Salesforce RevOps automation or deep modern React live-coding beyond Rahul's current comfort zone, still list it (do not silently drop relevant technical roles unless requested) and flag the gap clearly.

## 3. Verification & Accuracy Rules

1. **Inspect Actual Application Forms:** Never rely solely on aggregator tags ("Remote"). Check the destination ATS (`Greenhouse`, `Lever`, `Ashby`, `Teamtailor`, `Workable`, `SmartRecruiters`, `Rippling`) for hidden `Locations *` checkboxes, country dropdowns, or `"eligible to work without sponsorship"` blockers.
2. **Never Fabricate Data:** Record exact observed values for salaries, dates, and requirements. Distinguish original publication date from search-engine index dates. Mark missing values as `Not specified` / `Not disclosed`.
3. **Deduplicate Syndicated Roles:** Merge identical roles appearing across LinkedIn, Indeed, SimplyHired, Naukri, Jobgether, Remotive, Working Nomads, and HireSpot into one canonical entry keeping the most direct ATS application URL.
4. **Respect Access Boundaries:** Do not attempt to bypass CAPTCHAs, paywalls (`remote.co`, `justremote.co`, `himalayas.app` Cloudflare), login walls (`contra.com/jobs`), or user-declined domains (`blueoshan.com` was previously declined—skip unless the user explicitly authorizes it).

## 4. Standard 17-Column Output & CSV Schema

Always structure verified exports with these 17 columns:
1. `Company name`
2. `Exact job title`
3. `Job description summary`
4. `Employment type`
5. `Remote status` (`Worldwide` / `India eligible` / `Country restricted` / `Hybrid` / `On-site`)
6. `Eligible countries`
7. `Required experience`
8. `Required skills and qualifications`
9. `Salary or hourly rate`
10. `Date originally published`
11. `Date last updated`
12. `Application deadline`
13. `Direct application URL`
14. `Original source URL`
15. `Company career page URL`
16. `Current application status` (`Open` / `Closed` / `Unverified`)
17. `Additional information or restrictions`

If a CSV export is requested without Google Sheets access, write a cleanly quoted UTF-8 CSV and inform the user if the Google Sheets plugin/integration is needed for live sheet writes.
