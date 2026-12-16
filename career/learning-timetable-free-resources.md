# 8-Week Free Learning Timetable (Bridge to ₹60-80+ LPA Remote Roles)

**Goal:** Close the exact technical and interview gaps between your current 10+ year CRO/HubSpot CMS profile and the highest-paying remote consulting & full-stack roles—using **100% free YouTube courses and official documentation**.  
**Time Commitment:** ~2 hours/day (Mon-Fri) + ~3-4 hours/day (Sat-Sun) (~16-18 hrs/week).  
**Rule:** Every week ends with a **verifiable deployed artifact or GitHub commit**, not passive video watching.

---

## Week 1: GTM (`dataLayer.push`) + GA4 Event Instrumentation
**Why First:** Eliminates the "basic GTM only" objection on high-paying CRO & Growth Web Engineer roles in just 7 days.

- **Free Material (Video & Text):**
  - **YouTube (`@AnalyticsMania`):** *"Data Layer in Google Tag Manager || GTM Data Layer Tutorial with examples"* and *"Google Tag Manager tutorial for beginners"* (https://www.youtube.com/@AnalyticsMania)
  - **Text Guides (`analyticsmania.com`):** GTM Data Layer & GA4 Event Tracking guides (https://www.analyticsmania.com)
  - **Free Course (`measureschool.com` / `@MeasureSchool`):** *Google Tag Manager for Beginners Free Course* & GA4 DebugView tutorials (https://measureschool.com | https://www.youtube.com/@MeasureSchool)
- **Daily Schedule:**
  - **Mon-Tue (4h):** Watch Analytics Mania GTM + Data Layer tutorials. Practice writing `window.dataLayer.push({ event: ..., ... })` syntax.
  - **Wed-Thu (4h):** Set up a free GTM container + GA4 property on a test site (e.g., local clone of `rahuld.me` or test landing page). Configure **Custom Event Triggers** and **Data Layer Variables (DLVs)**.
  - **Fri (2h):** Practice firing GTM events from a simulated A/B test variant (e.g., variant impression + CTA click + form submit) and verifying in **GTM Preview Mode** and **GA4 DebugView**.
  - **Sat-Sun (6h):** Document a clean *"CRO Experiment + GTM dataLayer + GA4 Instrumentation"* snippet repo/gist so you can demo it in interviews.

---

## Weeks 2-3: HubSpot Developer Upgrade (Private Apps, APIs, Serverless & CMS React)
**Why:** Moves you out of commoditized Design Manager work into **HubSpot Solutions / Integrations / CMS React Developer** ($45-$70/hr bracket).

- **Free Material (Video & Text):**
  - **Free Official Certifications (`academy.hubspot.com`):**
    1. *HubSpot CMS for Developers*
    2. *Integrating with HubSpot I: Foundations*
    3. *Operations Hub Software* (focus on programmable automation / custom code actions)
  - **Official Developer Docs (`developers.hubspot.com`):**
    - *Creating Private Apps with Projects:* https://developers.hubspot.com/docs/platform/create-private-apps-projects
    - *Serverless Functions Overview & Reference:* https://developers.hubspot.com/docs/platform/serverless-functions-overview
    - *Custom Code Actions in Workflows:* https://developers.hubspot.com/docs/guides/automation/workflows/custom-code-actions
    - *CMS CLI Commands:* https://developers.hubspot.com/docs/cms/guides/getting-started/cli-commands
    - *CMS React Overview:* https://developers.hubspot.com/docs/cms/guides/react/overview
    - *Create UI Extensions in your Project-Built Private App:* https://developers.hubspot.com/docs/platform/create-ui-extensions-private-app
  - **YouTube (`@HubSpotDevelopers`):** https://www.youtube.com/@HubSpotDevelopers — watch sessions on *HubSpot Serverless Functions*, *Building UI Extensions with React and Serverless Functions*, and *Powering Multiple UI Extensions Through a Single Private App*.
- **Schedule:**
  - **Week 2 (Mon-Fri, 10h):** Complete *HubSpot CMS for Developers* + *Integrating with HubSpot I: Foundations* on HubSpot Academy (free HubSpot developer test portal). Practice `hs` CLI project scaffolding and Private App OAuth/scopes.
  - **Week 2 (Sat-Sun, 6h):** Build a Node.js + HubSpot REST API demo: webhook receiver or form submission syncing leads into HubSpot Contacts/Deals with deduplication and rate-limit retry handling.
  - **Week 3 (Mon-Fri, 10h):** Read *CMS React Overview* + *Create UI Extensions* + *Serverless Functions* docs and watch `@HubSpotDevelopers` walkthroughs. Complete *Operations Hub* programmable automation lessons.
  - **Week 3 (Sat-Sun, 6h):** **Deliverable:** Publish 1 public GitHub repo (`hubspot-cms-react-crm-bridge` or similar) with a **CMS React module + Serverless Function / Custom UI Extension card** and a clear README + 90-second Loom video.

---

## Weeks 4-5: Modern React + TypeScript Interview Fluency (Deepening Mistri Khata & RD-Mitra)
**Why:** You already built pre-launch **Next.js 16 + React 19** (`Mistri Khata`) and **React 18 + Vite + TanStack Query + Drizzle** (`RD Mitra`). Two weeks of focused study turns AI-assisted implementation into **100% interview-ready mastery** where you can explain and live-code every pattern without AI.

- **Free Material (Video & Text):**
  - **Official Docs:** https://react.dev/learn (Thinking in React, Managing State, Escape Hatches / `useEffect`, Server vs. Client Components)
  - **YouTube — freeCodeCamp:** *TypeScript in React - Full Tutorial* (Vite, typing `useState`, props, events, JSX)
  - **YouTube — AceDevHub / SuperSimpleDev:** *TypeScript Full Course (React + TS section)* & *React Tutorial Full Course (Beginner to Pro)* (inference, unions, generics, utility types, typed context, testing)
- **Schedule:**
  - **Week 4 (Mon-Fri, 10h):** Work through `react.dev/learn` + freeCodeCamp *TypeScript in React*. Rebuild 2 small UI components **from scratch without AI** (e.g., debounced search table + validated multi-step form with typed props/hooks).
  - **Week 4 (Sat-Sun, 6h):** Code walkthrough of **RD-Mitra** (`client/`, `server/`, `shared/schema.ts`): trace every React Query hook, Zod schema, Express route, and Drizzle query until you can explain all data flows verbally on a whiteboard.
  - **Week 5 (Mon-Fri, 10h):** Study TypeScript generics/utility types + Next.js App Router (`SSR` vs `CSR`, route handlers `/api/*`, JWT cookie auth, Zod validation) using `Mistri Khata` as your study reference.
  - **Week 5 (Sat-Sun, 6h):** **Deliverable:** Deploy both **Mistri Khata** and **RD-Mitra** live (e.g., free-tier Vercel/Render/Railway/VPS demo instances with demo login credentials) and write crisp architectural case studies for `rahuld.me`.

---

## Week 6: Webflow CMS + Core Web Vitals & Technical Performance
**Why:** Growth Web Developer & CRO Engineer roles pay top dollar when you combine experimentation with **Webflow CMS** and measurable **Core Web Vitals (LCP, INP, CLS)** wins.

- **Free Material (Video & Text):**
  - **Webflow University (Free):** *Webflow 101* & *Webflow CMS* courses (`university.webflow.com` / YouTube)
  - **Google `web.dev` (Free Text Courses):**
    - *Learn Performance:* https://web.dev/learn/performance
    - *Core Web Vitals (LCP, INP, CLS):* https://web.dev/explore/learn-core-web-vitals
- **Schedule:**
  - **Mon-Wed (6h):** Complete *Webflow 101* & *Webflow CMS* collections/dynamic pages videos; build 1 clean responsive SaaS landing page + CMS collection in Webflow's free workspace.
  - **Thu-Fri (4h):** Study `web.dev/learn/performance` (critical rendering path, LCP image optimization, INP main-thread blocking, CLS stability—directly ties into flicker-free CRO script execution!).
  - **Sat-Sun (6h):** **Deliverable:** Run Chrome DevTools Lighthouse + Performance audits on your deployed demos (`rahuld.me`, `Mistri Khata`, `RD-Mitra`) and fix any LCP/CLS/INP bottlenecks, documenting before/after improvements.

---

## Weeks 7-8: Portfolio Packaging, Mock Interviews & High-Ticket Outreach Sprint
**Why:** Skills don't convert to ₹60-80 LPA without public proof and direct outreach to decision-makers.

- **Week 7 — Packaging & Technical Prep:**
  - **Mon-Tue (4h):** Finalize 2 tailored resumes (1: *Senior CRO & HubSpot CMS / Growth Web Engineer*; 2: *Senior Full-Stack & HubSpot Integration Consultant*).
  - **Wed-Thu (4h):** Record three **60-90 second Loom videos**:
    1. *Flicker-free CRO & GTM/GA4 architecture walkthrough*
    2. *HubSpot CMS React + Private App API integration demo*
    3. *Mistri Khata / RD-Mitra full-stack architecture demo*
  - **Fri-Sun (8h):** Practice live technical interview drills (2 JS/TS DOM & async coding problems + 2 React state/component challenges + system design walkthrough of HubSpot API sync & Mistri Khata multi-tenant RBAC).
- **Week 8 — Targeted Global Outreach (Daily Habit):**
  - **Daily (Mon-Fri, 2h/day):**
    - Send **5 personalized outreach messages/day** (25/week) to Engineering/CRO/Delivery Leads at global CRO agencies, Elite/Diamond HubSpot partners, and remote-first B2B SaaS teams.
    - Submit **3-5 high-value, custom proposals/week** on Upwork/direct boards (only $40+/hr retainers or $70k+ global roles).
  - **Weekend (Sat-Sun, 4h):** Review outreach reply rates, refine pitch/portfolio based on feedback, and apply to newly posted Worldwide / India-eligible roles.

---

## Quick Checklist of Free Certifications & Bookmarks
- [ ] **HubSpot Academy:** *HubSpot CMS for Developers* (Free)
- [ ] **HubSpot Academy:** *Integrating with HubSpot I: Foundations* (Free)
- [ ] **HubSpot Academy:** *Operations Hub Software* (Free)
- [ ] **Analytics Mania / MeasureSchool:** GTM `dataLayer.push` + GA4 DebugView (Free)
- [ ] **react.dev/learn + freeCodeCamp TypeScript in React** (Free)
- [ ] **Webflow University:** *Webflow 101* + *Webflow CMS* (Free)
- [ ] **Google web.dev:** *Learn Performance* + Core Web Vitals (Free)
- [ ] **HubSpot Academy (Extra):** *Marketing Hub Software* + *HubSpot Reporting* (Free)
- [ ] **Make Academy / Zapier Learn (Extra):** Make Basics + HubSpot Webhook/CRM Automations (Free)

---

## Extra Learnings (Optional Expansion After Core Plan): HubSpot CRM Ops, Marketing Automation, Reporting & Zapier / Make

**Why Extra:** Expands eligibility beyond HubSpot CMS/API Developer roles into **HubSpot Marketing Ops, RevOps, and Solutions Specialist** roles using 100% free official academies and free-tier sandboxes.

### Module E1: Advanced HubSpot Workflows, Email Marketing, CRM Configuration & Data Management
- **Covers:**
  - Advanced workflows (branching `if/then`, delays, enrollment/re-enrollment triggers, suppression lists, goal criteria).
  - Email marketing (automated nurture sequences, personalization tokens, A/B subject/body tests, subscription preferences).
  - CRM configuration & data management: custom/calculated properties, deal & ticket pipelines/stage gates, lifecycle stages (`Subscriber → Lead → MQL → SQL → Customer`), active vs. static segmentation lists, and deduplication/CSV import hygiene.
- **Free Material:**
  - **HubSpot Academy (`academy.hubspot.com`):** *Marketing Hub Software*, *Sales Hub Software*, and *HubSpot Marketing Automation* (free official video lessons + sandbox exercises).
  - **Practice Sandbox:** Use a free **HubSpot Developer Test Portal** to build a realistic Lead-to-Deal lifecycle workflow, custom Contact/Company/Deal properties, an active MQL segmentation list, and a 3-step automated nurture email sequence.

### Module E2: HubSpot Reporting, Analytics & Dashboards
- **Covers:**
  - Single-object and cross-object custom report builder (Contacts ↔ Deals ↔ Campaigns).
  - Funnel/pipeline conversion tracking, marketing email/landing-page performance metrics, and multi-widget executive dashboards.
- **Free Material:**
  - **HubSpot Academy (`academy.hubspot.com`):** *HubSpot Reporting* / *Data & Reporting in HubSpot* lessons + Knowledge Base reporting docs (`knowledge.hubspot.com`).
  - **Practice Deliverable:** Build a 4-panel dashboard inside your HubSpot test portal (*Leads by Source*, *MQL → SQL Funnel*, *Deal Pipeline Velocity*, and *Landing Page Conversion Summary*).

### Module E3: No-Code / Low-Code Integrations (Zapier, Make & n8n)
- **Covers:**
  - Multi-step automation scenarios connecting forms, webhooks, Google Sheets, Slack, or billing tools into HubSpot Contacts/Deals.
  - Routers, filters, error handlers, deduplication lookups before create/update, and knowing when to use Zapier/Make vs. HubSpot native workflows or custom Private Apps.
- **Free Material:**
  - **Make Academy (`academy.make.com`):** Free *Make Foundation* & *Make Basics* tracks + free-tier Make account with HubSpot CRM & Webhooks modules.
  - **Zapier Learn / Help Docs (`zapier.com/learn`):** Free Zapier fundamentals + free-tier multi-step test webhook workflow (note: Webhooks/some premium connectors may require trial or Make's free webhook module).
  - **Practice Deliverable:** Build and document a working **Webhook → Filter/Format → Upsert HubSpot Contact & Deal → Slack/Email Alert** scenario in Make (plus screenshot/Loom walkthrough).
