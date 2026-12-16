---
name: job-application-tailor
description: >-
  Evaluates a specific job URL for eligibility and technical fit for Rahul Dahake,
  and tailors resumes, cover letters, screening answers, or consultant pitches
  strictly grounded in his real experience without fabricating skills or hardcoding
  client-dependent metrics.
---

# Job Application & Fit Tailor Skill

Use this skill whenever the user pastes a specific job URL or asks to draft a resume variant, cover letter, Upwork proposal, LinkedIn outreach message, or screening form response.

## 1. Pre-Check Before Drafting (Mandatory)

First read `rahul-career-advisor` ([SKILL.md](../rahul-career-advisor/SKILL.md) and [profile-and-projects.md](../rahul-career-advisor/references/profile-and-projects.md)), then inspect the target job posting **including its application form**:

1. **Eligibility Gate:** Does it allow Indian residents / international Software Consultants, or does it restrict to US/Canada/EU work authorization? If restricted, warn Rahul immediately before drafting any application materials.
2. **Stack & Ownership Gate:** Compare requirements against Rahul's verified boundaries:
   - *CRO:* Purely A/B test code dev & deployment (`VWO`, `Kameleoon`, `Intellimize`, `Varify.io`), minimal layout flicker (never hardcode fixed millisecond flicker values). PMs/Analysts handled post-launch analytics; GTM is basic/upskilling.
   - *HubSpot:* Primarily Design Manager (`HubL`, `HubDB`, `HubSpot CLI`, templates, custom modules, forms). Clients owned marketing automation.
   - *Other CMS:* Marketo, Instapage, basic Webflow & WordPress pages.
   - *Full-Stack / AI:* Modern **Next.js 16 + React 19 + TypeScript + Prisma/PostgreSQL** (`Mistri Khata`) and **React 18 + Vite + Express + Drizzle + PostgreSQL** (`RD-Mitra`), plus historical PHP/Laravel, Angular, Node.js, MySQL, MariaDB, MongoDB.
3. **Compensation Gate:** Check whether the role aligns with Rahul's **₹60-80+ LPA (~$70k-$95k+ USD/yr)** target or serves as a strategic stepping stone/retainer.

## 2. Tailoring Guidelines

- **Select the Right Positioning Angle:**
  - *CRO / Growth Web Roles:* Lead with 5 yrs US Remote Spiralyze tenure, multi-platform experimentation, DOM/CSS isolation, flicker-free execution, and CMS rollout speed.
  - *HubSpot Roles:* Lead with HubSpot Design Manager + HubL + HubDB + HubSpot CLI production rollouts, plus full-stack JS/TS/Node/REST API roots.
  - *Full-Stack / AI-Enabled Roles:* Lead with **Mistri Khata** and **RD-Mitra** as **AI-Accelerated Full-Stack Product Engineering** (architecture, RBAC, DB schemas, automated test scripts, cost discipline).
- **Truthful Gap Handling:** Never claim production mastery of tools Rahul has only touched lightly (e.g., GTM analytics strategy, HubSpot CRM workflow ops, deep React state from 3 yrs ago without noting recent Next.js/React AI-built apps). Frame gaps honestly using transferable engineering depth.
- **Mandatory Exclusions:** Never mention `Wizlge` or `RD-AppZip`. Never output hardcoded fixed millisecond flicker values.

## 3. Output Format

When evaluating a job URL, output:
1. **Eligibility Verdict** (Eligible / Ineligible / Verify on ATS, with verbatim evidence from posting/form)
2. **Technical Fit & Compensation Verdict** (Strong match / Partial bridge / Skip)
3. **Tailored Pitch / Screening Answers** (only if eligible or user explicitly wants outreach anyway)
