const STORAGE_KEY = "rahul-study-tracker-v1";
const THEME_KEY = "rahuld-theme";

/**
 * Sequential Step-by-Step Study Plan Guide starting Saturday, Dec 19, 2026
 * Phase 1 (Weeks 1–4): Brand SEO, GTM/GA4, HubSpot APIs/CLI/Serverless, Webflow + CWV, CRM Ops & Make/Zapier
 * Phase 2 (Weeks 5–6): React — Zero to Hero in 2 Weeks (Starts Immediately After Phase 1 Completion)
 * Phase 3 (Week 7):    Proof Packaging (Loom Demos) & High-Ticket Global Outreach Sprint
 */
const STUDY_PLAN = [
  /* =========================================================
     PHASE 1: CORE CRO, ENTITY SEO, HUBSPOT DEV, WEBFLOW & OPS
     ========================================================= */
  {
    id: "week-1",
    label: "PHASE 1 · WEEK 01 · DEC 19 – DEC 25, 2026",
    startDate: "2026-12-19",
    endDate: "2026-12-25",
    phaseTag: "Phase 1 Foundation",
    title: "Personal Brand Entity SEO  //  GTM + GA4 Event Tracking",
    goal: "Claim Page-1 entity citations tomorrow (Dec 19–20) and close the basic-GTM instrumentation gap by Dec 25.",
    topics: [
      {
        id: "w1-entity-seo-blog",
        track: "phase-1",
        trackLabel: "Phase 1 · Brand SEO",
        days: "Dec 19 – Dec 20 (Sat–Sun)",
        title: "Claim Dev.to, Hashnode & Medium (@rahuldahake) + Publish 3 Technical Articles",
        summary: "Own Google Page 1 for 'Rahul Dahake' using high-DA developer platforms linking back to rahuld.me.",
        subtopics: [
          {
            id: "w1-seo-1",
            time: "~45m",
            text: "Create & standardize Dev.to, Hashnode & Medium profiles (@rahuldahake)",
            guide: "Use your exact entity signature everywhere: 'Rahul Dahake - Senior Frontend Developer (Consultant) | CRO, HubSpot CMS, JS, TS (Ex-Spiralyze · US Remote)' and link https://rahuld.me/, LinkedIn, and GitHub.",
            links: [
              { kind: "Platform", label: "Dev.to — Create Profile", url: "https://dev.to/" },
              { kind: "Platform", label: "Hashnode — Free Dev Blog", url: "https://hashnode.com/" },
              { kind: "Platform", label: "Medium — Profile Setup", url: "https://medium.com/" }
            ]
          },
          {
            id: "w1-seo-2",
            time: "~1.5h",
            text: "Publish Article #1: Flicker-Free A/B Testing on Dynamic React & Angular SPAs",
            guide: "Explain MutationObserver + style injection + anti-flicker patterns without client-specific numbers. Include a canonical/author bio link back to https://rahuld.me/.",
            links: [
              { kind: "Publish", label: "Dev.to — New Post Editor", url: "https://dev.to/new" }
            ]
          },
          {
            id: "w1-seo-3",
            time: "~1.5h",
            text: "Publish Article #2: Automating Asana → Figma → Chrome DevTools QA with AI Agent Skills",
            guide: "Walk through how your AI skill fetches Asana specs, inspects Figma tokens, tests code inside live Chrome DevTools, and runs a QA checklist. Cross-link https://rahuld.me/.",
            links: [
              { kind: "Publish", label: "Hashnode — Publish Story", url: "https://hashnode.com/" }
            ]
          },
          {
            id: "w1-seo-4",
            time: "~1.5h",
            text: "Publish Article #3: HubSpot Design Manager to HubL + HubDB Production Rollout Patterns",
            guide: "Share real frontend production lessons converting winning CRO test variants into HubSpot CMS custom modules and HubDB tables. Cross-link https://rahuld.me/.",
            links: [
              { kind: "Publish", label: "Medium — New Story", url: "https://medium.com/new-story" }
            ]
          }
        ],
        resources: [
          { kind: "Platform", label: "Dev.to", url: "https://dev.to/" },
          { kind: "Platform", label: "Hashnode", url: "https://hashnode.com/" },
          { kind: "Platform", label: "Medium", url: "https://medium.com/" }
        ]
      },
      {
        id: "w1-gtm-ga4",
        track: "phase-1",
        trackLabel: "Phase 1 · CRO & Analytics",
        days: "Dec 21 – Dec 25 (Mon–Fri)",
        title: "GTM Container, dataLayer.push() & GA4 DebugView Mastery",
        summary: "Own client-side experiment event tracking from variant impression through CTA click and form conversion.",
        subtopics: [
          {
            id: "w1-gtm-1",
            time: "~2h",
            text: "Step 1: Master GTM Tags, Triggers, Variables & Container Setup",
            guide: "Create a free test Google Tag Manager container and trace how Tags listen to Triggers using built-in/custom Variables.",
            links: [
              { kind: "Video", label: "GTM Tutorial for Beginners (Analytics Mania)", url: "https://www.youtube.com/watch?v=hc4EOTiCpA4" },
              { kind: "Article", label: "GA4 Install Options Guide (Analytics Mania)", url: "https://www.youtube.com/watch?v=oxkawKfekKw" }
            ]
          },
          {
            id: "w1-gtm-2",
            time: "~2h",
            text: "Step 2: Learn window.dataLayer.push() Syntax & Data Layer Variables (DLVs)",
            guide: "Practice pushing structured JSON objects like window.dataLayer.push({ event: 'ab_test_impression', experiment_id: 'exp_01', variant: 'v1' }) and extracting keys via DLVs.",
            links: [
              { kind: "Video", label: "Data Layer in GTM Tutorial (Analytics Mania)", url: "https://www.youtube.com/watch?v=hyZQLQITeV4" },
              { kind: "Article", label: "Ultimate GTM Data Layer Guide (Analytics Mania)", url: "https://www.analyticsmania.com/post/ultimate-google-tag-manager-data-layer-tutorial/" },
              { kind: "Article", label: "Pull Data from Data Layer (Analytics Mania)", url: "https://www.analyticsmania.com/post/pull-data-from-data-layer-google-tag-manager-tutorial/" }
            ]
          },
          {
            id: "w1-gtm-3",
            time: "~2h",
            text: "Step 3: Configure GA4 Event Tags & Custom Event Triggers",
            guide: "Set up a test GA4 property and wire a Custom Event Trigger ('ab_test_impression', 'ab_cta_click') to a GA4 Event Tag passing custom parameters.",
            links: [
              { kind: "Video", label: "GA4 Tutorial for Beginners (Analytics Mania)", url: "https://www.youtube.com/watch?v=-Y-RQtYLpHM" },
              { kind: "Article", label: "Track Custom Events with GA4 (Analytics Mania)", url: "https://www.analyticsmania.com/post/how-to-track-custom-events-with-google-analytics-4/" }
            ]
          },
          {
            id: "w1-gtm-4",
            time: "~2h",
            text: "Step 4: Fire Live Events on Local Page & Verify in GTM Preview + GA4 DebugView",
            guide: "Inject your test A/B script locally, trigger impression + CTA click + form submit, and confirm every parameter lands cleanly inside GA4 DebugView.",
            links: [
              { kind: "Article", label: "DebugView in GA4 Complete Guide (Analytics Mania)", url: "https://www.analyticsmania.com/post/debugview-in-google-analytics-4/" }
            ]
          },
          {
            id: "w1-gtm-5",
            time: "~1h",
            text: "Step 5: Save Clean 'CRO Experiment + GTM dataLayer' Gist for Interviews",
            guide: "Write a clean reusable JS helper snippet pushing deduplicated impression & click events to window.dataLayer with safe array initialization.",
            links: [
              { kind: "Platform", label: "GitHub Gist — Save Snippet", url: "https://gist.github.com/" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "GTM Course (Analytics Mania)", url: "https://www.youtube.com/watch?v=hc4EOTiCpA4" },
          { kind: "Video", label: "Data Layer Tutorial (Analytics Mania)", url: "https://www.youtube.com/watch?v=hyZQLQITeV4" },
          { kind: "Article", label: "GA4 DebugView Guide", url: "https://www.analyticsmania.com/post/debugview-in-google-analytics-4/" }
        ]
      }
    ]
  },
  {
    id: "week-2",
    label: "PHASE 1 · WEEK 02 · DEC 26, 2026 – JAN 1, 2027",
    startDate: "2026-12-26",
    endDate: "2027-01-01",
    phaseTag: "Phase 1 HubSpot Upgrade",
    title: "HubSpot CLI, Developer Projects, Private Apps, REST APIs & Serverless",
    goal: "Upgrade from Design Manager into HubSpot Integrations, Private Apps, Serverless Functions & Custom Code Actions.",
    topics: [
      {
        id: "w2-hubspot-api",
        track: "phase-1",
        trackLabel: "Phase 1 · HubSpot Dev",
        days: "Dec 26 – Jan 1",
        title: "HubSpot CMS Certification, Developer Projects, REST API Lead Sync & Serverless",
        summary: "Own end-to-end HubSpot CMS CLI workflows, Contacts/Deals CRM APIs, and serverless backend functions.",
        subtopics: [
          {
            id: "w2-hs-1",
            time: "~3h",
            text: "Step 1: Complete HubSpot Academy — HubSpot CMS for Developers",
            guide: "Sign into your free HubSpot Developer Test Portal and finish the official CMS for Developers modules + practicum.",
            links: [
              { kind: "Course", label: "HubSpot Academy (Official Certifications)", url: "https://academy.hubspot.com/" },
              { kind: "Docs", label: "HubSpot CMS Start Building Overview", url: "https://developers.hubspot.com/docs/cms/start-building/introduction/overview" }
            ]
          },
          {
            id: "w2-hs-2",
            time: "~2.5h",
            text: "Step 2: Complete HubSpot Academy — Integrating with HubSpot I (Foundations)",
            guide: "Learn OAuth vs Private App access tokens, CRM object associations, API scopes, and webhook architecture.",
            links: [
              { kind: "Course", label: "HubSpot Academy — Integrations Track", url: "https://academy.hubspot.com/" },
              { kind: "Docs", label: "HubSpot Developer Platform Overview", url: "https://developers.hubspot.com/docs/apps/developer-platform/overview" }
            ]
          },
          {
            id: "w2-hs-3",
            time: "~2h",
            text: "Step 3: Master HubSpot CLI & Developer Projects Local Workflow",
            guide: "Install @hubspot/cli globally, run 'hs auth', scaffold a developer project, and test local hot-reloading workflows.",
            links: [
              { kind: "Video", label: "HubSpot Developer Projects & Local Dev (HubSpot Devs)", url: "https://www.youtube.com/watch?v=GiGyNxni6oY" },
              { kind: "Docs", label: "HubSpot Developer Docs Home", url: "https://developers.hubspot.com/docs" }
            ]
          },
          {
            id: "w2-hs-4",
            time: "~3h",
            text: "Step 4: Build Node.js CRM v3 Lead Sync (Contacts + Deals + 429 Retry)",
            guide: "Write a clean Node.js script syncing form leads to /crm/v3/objects/contacts and associating a Deal, adding email search deduplication and exponential backoff on HTTP 429.",
            links: [
              { kind: "Docs", label: "CRM Contacts API v3 Guide", url: "https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/contacts/guide" },
              { kind: "Docs", label: "CRM Deals API v3 Guide", url: "https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/deals/guide" }
            ]
          },
          {
            id: "w2-hs-5",
            time: "~2.5h",
            text: "Step 5: Study HubSpot Serverless Functions & Custom Code Workflow Actions",
            guide: "Understand serverless.json endpoints, environment secrets handling, and Node.js custom code actions inside HubSpot Workflows.",
            links: [
              { kind: "Video", label: "HubSpot Serverless Functions (HubSpot Developers)", url: "https://www.youtube.com/watch?v=5jdWvq8kinM" },
              { kind: "Docs", label: "Serverless Functions Overview (Developer Platform)", url: "https://developers.hubspot.com/docs/apps/developer-platform/add-features/serverless-functions/overview" },
              { kind: "Docs", label: "Legacy Projects Serverless Functions Guide", url: "https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/build-with-projects/serverless-functions" },
              { kind: "Docs", label: "Workflows Custom Code Actions API Docs", url: "https://developers.hubspot.com/docs/api-reference/2026-03/automation/workflow-actions/custom-code-actions" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "HubSpot Dev Projects & Local Dev", url: "https://www.youtube.com/watch?v=GiGyNxni6oY" },
          { kind: "Video", label: "HubSpot Serverless Functions", url: "https://www.youtube.com/watch?v=5jdWvq8kinM" },
          { kind: "Course", label: "HubSpot Academy", url: "https://academy.hubspot.com/" }
        ]
      }
    ]
  },
  {
    id: "week-3",
    label: "PHASE 1 · WEEK 03 · JAN 2 – JAN 8, 2027",
    startDate: "2027-01-02",
    endDate: "2027-01-08",
    phaseTag: "Phase 1 Growth & Performance",
    title: "Webflow CMS Production + Core Web Vitals (LCP, INP, CLS)",
    goal: "Expand Growth Web CMS coverage (Webflow) and turn anti-flicker speed mastery into verifiable CWV wins.",
    topics: [
      {
        id: "w3-webflow-cwv",
        track: "phase-1",
        trackLabel: "Phase 1 · Growth & Perf",
        days: "Jan 2 – Jan 8",
        title: "Webflow 101, Webflow CMS & Chrome DevTools Core Web Vitals",
        summary: "Ship a dynamic Webflow CMS demo page and debug live LCP, INP, and CLS metrics cleanly.",
        subtopics: [
          {
            id: "w3-wf-1",
            time: "~2h",
            text: "Step 1: Complete Webflow 101 Box Model, Flexbox & Responsive Grid Basics",
            guide: "Learn Webflow's visual class inheritance and CSS grid layout conventions so client Webflow builds feel effortless.",
            links: [
              { kind: "Video", label: "Webflow for Beginners: Webflow 101 (Official Webflow)", url: "https://www.youtube.com/watch?v=setu9Ir1miY" },
              { kind: "Video", label: "Learn Webflow in 16 Minutes (Flux Academy)", url: "https://www.youtube.com/watch?v=vvyPj5bTcgQ" },
              { kind: "Course", label: "Webflow University Free Courses", url: "https://university.webflow.com/" }
            ]
          },
          {
            id: "w3-wf-2",
            time: "~2h",
            text: "Step 2: Build a Dynamic Webflow CMS Collection & Collection Template Page",
            guide: "In a free Webflow workspace, create a Case Studies / Blog Collection, bind Collection Lists, and publish a responsive staging link.",
            links: [
              { kind: "Video", label: "Intro to the Webflow CMS (Official Webflow)", url: "https://www.youtube.com/watch?v=brrC1W6LXRk" }
            ]
          },
          {
            id: "w3-wf-3",
            time: "~2.5h",
            text: "Step 3: Master Core Web Vitals (LCP, INP, CLS) & Critical Rendering Path",
            guide: "Read Google's official performance course, connecting resource prioritization, main-thread long tasks, and layout shifts back to zero-flicker CRO engineering.",
            links: [
              { kind: "Article", label: "Google web.dev — Learn Performance Course", url: "https://web.dev/learn/performance" },
              { kind: "Article", label: "Google web.dev — Learn Core Web Vitals", url: "https://web.dev/explore/learn-core-web-vitals" }
            ]
          },
          {
            id: "w3-wf-4",
            time: "~2h",
            text: "Step 4: Debug Live LCP, INP & CLS in Chrome DevTools Performance Panel",
            guide: "Record live DevTools traces on rahuld.me and a heavy marketing site, identifying LCP render delay and long animation frames.",
            links: [
              { kind: "Video", label: "Monitor Live Core Web Vitals (Chrome for Developers)", url: "https://www.youtube.com/watch?v=M5oe010pYbA" },
              { kind: "Video", label: "Core Web Vitals in DevTools Timeline (Chrome for Devs)", url: "https://www.youtube.com/watch?v=t8YBZLjL-KU" },
              { kind: "Video", label: "Debugging CWV with Chrome DevTools (Google Search Central)", url: "https://www.youtube.com/watch?v=M3lA6tJx-a4" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "Webflow 101 (Webflow)", url: "https://www.youtube.com/watch?v=setu9Ir1miY" },
          { kind: "Video", label: "Live CWV in DevTools (Chrome)", url: "https://www.youtube.com/watch?v=M5oe010pYbA" },
          { kind: "Article", label: "web.dev Learn Performance", url: "https://web.dev/learn/performance" }
        ]
      }
    ]
  },
  {
    id: "week-4",
    label: "PHASE 1 · WEEK 04 · JAN 9 – JAN 15, 2027",
    startDate: "2027-01-09",
    endDate: "2027-01-15",
    phaseTag: "Phase 1 Completion Gate",
    title: "HubSpot CRM Workflows, Reporting Dashboards & Make / Zapier Automation",
    goal: "Complete HubSpot CRM Ops & no-code automation + record Loom #1 so Phase 1 finishes 100% before starting React Zero to Hero.",
    topics: [
      {
        id: "w4-crm-workflows",
        track: "launch-ops",
        trackLabel: "Phase 1 · CRM Ops",
        days: "Jan 9 – Jan 12",
        title: "HubSpot Workflows, CRM Properties, Segmentation, Reporting & Dashboards",
        summary: "Own CRM lifecycle configuration, active segmentation, custom reports, and executive funnel dashboards.",
        subtopics: [
          {
            id: "w4-crm-1",
            time: "~2h",
            text: "Step 1: Master HubSpot Workflows (Branching, Delays, Triggers & Suppression)",
            guide: "Study enrollment triggers, re-enrollment rules, if/then branches, goals, and suppression lists inside your free HubSpot portal.",
            links: [
              { kind: "Video", label: "HubSpot Workflows: The Complete Guide (HubSpot)", url: "https://www.youtube.com/watch?v=JuE9HWY8gTg" },
              { kind: "Video", label: "Create Your First HubSpot Workflow (On The Fuze)", url: "https://www.youtube.com/watch?v=dKSO4DTuYeY" },
              { kind: "Article", label: "HubSpot KB — Organize Your Workflows", url: "https://knowledge.hubspot.com/workflows/organize-your-workflows" }
            ]
          },
          {
            id: "w4-crm-2",
            time: "~2h",
            text: "Step 2: Configure Custom Properties, Deal Pipelines, Lifecycle Stages & Active Lists",
            guide: "Build Subscriber → Lead → MQL → SQL → Customer stages, custom Contact/Deal properties, and active vs static segmentation lists.",
            links: [
              { kind: "Article", label: "HubSpot KB — Active vs Static Lists (Segments)", url: "https://knowledge.hubspot.com/segments/create-active-or-static-lists" },
              { kind: "Course", label: "HubSpot Academy — Marketing & Sales Hub", url: "https://academy.hubspot.com/" }
            ]
          },
          {
            id: "w4-crm-3",
            time: "~2h",
            text: "Step 3: Build Cross-Object Custom Reports & 4-Panel Executive Dashboard",
            guide: "Create single/cross-object Contacts ↔ Deals reports and assemble Leads by Source, MQL→SQL Funnel, Pipeline Velocity & LP Conversion widgets.",
            links: [
              { kind: "Article", label: "HubSpot KB — Create Custom Reports", url: "https://knowledge.hubspot.com/reports/create-custom-reports" },
              { kind: "Article", label: "HubSpot KB — Manage Dashboards", url: "https://knowledge.hubspot.com/dashboards/manage-your-dashboards" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "HubSpot Workflows Guide", url: "https://www.youtube.com/watch?v=JuE9HWY8gTg" },
          { kind: "Article", label: "Custom Reports KB", url: "https://knowledge.hubspot.com/reports/create-custom-reports" }
        ]
      },
      {
        id: "w4-make-zapier",
        track: "launch-ops",
        trackLabel: "Phase 1 · Make & Zapier",
        days: "Jan 13 – Jan 15",
        title: "Make & Zapier Multi-Step Automations + Phase 1 Wrap-Up Loom",
        summary: "Connect external webhooks into HubSpot CRM cleanly and record Loom #1 before entering the 2-week React sprint.",
        subtopics: [
          {
            id: "w4-mk-1",
            time: "~2h",
            text: "Step 1: Learn Make.com Scenarios (Webhooks, Routers, Filters & Error Handlers)",
            guide: "Follow Kevin Stratvert's walkthrough and build a free-tier Make scenario: Webhook → Filter/Format → Upsert HubSpot Contact & Deal → Alert.",
            links: [
              { kind: "Video", label: "Make.com Automation Tutorial (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JSA2oezQWOU" },
              { kind: "Course", label: "Make Academy (Free Foundation Tracks)", url: "https://academy.make.com/" }
            ]
          },
          {
            id: "w4-mk-2",
            time: "~1.5h",
            text: "Step 2: Learn Zapier Multi-Step Zaps, Formatters & Deduplication Decisions",
            guide: "Understand Zapier Paths, Formatter, and when to choose Make/Zapier vs native HubSpot Workflows vs custom Private Apps.",
            links: [
              { kind: "Video", label: "Zapier Tutorial for Beginners (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JtdUgJGI_Oo" },
              { kind: "Article", label: "Zapier Learn Resource Guides", url: "https://zapier.com/resources/guides" }
            ]
          },
          {
            id: "w4-mk-3",
            time: "~1.5h",
            text: "Step 3 (Phase 1 Completion Gate): Record Loom #1 — CRO + DevTools QA + GTM/GA4 Demo",
            guide: "Record a crisp 90-second Loom showing anti-flicker CRO execution, Asana→Figma→DevTools QA automation, and live GTM dataLayer events in GA4 DebugView.",
            links: [
              { kind: "Tool", label: "Loom Free Screen Recorder", url: "https://www.loom.com/" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "Make.com Tutorial (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JSA2oezQWOU" },
          { kind: "Video", label: "Zapier Tutorial (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JtdUgJGI_Oo" }
        ]
      }
    ]
  },

  /* =========================================================
     PHASE 2: REACT (ZERO TO HERO) IN 2 WEEKS
     (STARTS IMMEDIATELY AFTER PHASE 1 COMPLETION)
     ========================================================= */
  {
    id: "react-week-1",
    label: "PHASE 2 · REACT ZERO TO HERO · WEEK 01 (DAYS 1–7) · JAN 16 – JAN 22, 2027",
    startDate: "2027-01-16",
    endDate: "2027-01-22",
    phaseTag: "React Sprint Week 1",
    title: "React Zero to Hero (Part 1): Components, State, Effects, Custom Hooks & TypeScript",
    goal: "Start cleanly after Phase 1 completion. Build zero-AI muscle memory from JSX & state fundamentals through React Hooks & TypeScript.",
    topics: [
      {
        id: "r1-core-ui",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 1–3",
        days: "Days 1–3 · Jan 16 – Jan 18",
        title: "Zero-AI React Core: JSX, Components, Props, State & Event Handling",
        summary: "Rebuild core React mental models without AI autocomplete so every UI primitive feels automatic.",
        subtopics: [
          {
            id: "r1-c-1",
            time: "~2h",
            text: "Day 1 AM — Setup Vite + Describing the UI (JSX, Components, Props & Keys)",
            guide: "Scaffold a clean Vite React app ('npm create vite@latest'). Read react.dev Describing the UI and follow Mosh's modern React walkthrough up to lists & props.",
            links: [
              { kind: "Docs", label: "react.dev — Describing the UI", url: "https://react.dev/learn/describing-the-ui" },
              { kind: "Video", label: "React Tutorial for Beginners (Programming with Mosh)", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" },
              { kind: "Video", label: "Full React Tutorial #1 (Net Ninja)", url: "https://www.youtube.com/watch?v=j942wKiXFu8" }
            ]
          },
          {
            id: "r1-c-2",
            time: "~2h",
            text: "Day 1 PM – Day 2 — Interactivity, State Snapshots & Immutable Array/Object Updates",
            guide: "Master useState batching, functional updater 'prev => ...', and never mutating state arrays directly.",
            links: [
              { kind: "Docs", label: "react.dev — Adding Interactivity", url: "https://react.dev/learn/adding-interactivity" },
              { kind: "Video", label: "Learn useState In 15 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=O6P86uwfdR0" },
              { kind: "Video", label: "React Hooks: useState Explained (Cosden Solutions)", url: "https://www.youtube.com/watch?v=V9i3cGD-mts" }
            ]
          },
          {
            id: "r1-c-3",
            time: "~2.5h",
            text: "Day 3 — Managing State, Lifting State Up & No-AI Mini Build #1",
            guide: "Without AI autocomplete, build an interactive Filterable Transaction / Expense Table with category tabs, live search input, add/delete row, and derived running total.",
            links: [
              { kind: "Docs", label: "react.dev — Managing State", url: "https://react.dev/learn/managing-state" },
              { kind: "Video", label: "React Full Course for Free (Bro Code — Sections 1–10)", url: "https://www.youtube.com/watch?v=CgkZ7MvWUAA" }
            ]
          }
        ],
        resources: [
          { kind: "Docs", label: "react.dev/learn", url: "https://react.dev/learn" },
          { kind: "Video", label: "React Tutorial (Programming with Mosh)", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" },
          { kind: "Video", label: "Learn useState (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=O6P86uwfdR0" }
        ]
      },
      {
        id: "r1-hooks-architecture",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 4–5",
        days: "Days 4–5 · Jan 19 – Jan 20",
        title: "useEffect Mastery, useReducer, useContext & Reusable Custom Hooks",
        summary: "Know exactly when NOT to use useEffect, prevent race conditions with AbortController, and compose clean custom hooks.",
        subtopics: [
          {
            id: "r1-h-1",
            time: "~2h",
            text: "Day 4 AM — Effects, Cleanup Functions & 'You Might Not Need an Effect'",
            guide: "Study Effect lifecycles, dependency arrays, and eliminate derived-state anti-patterns by computing during render.",
            links: [
              { kind: "Docs", label: "react.dev — Escape Hatches", url: "https://react.dev/learn/escape-hatches" },
              { kind: "Docs", label: "react.dev — You Might Not Need an Effect", url: "https://react.dev/learn/you-might-not-need-an-effect" },
              { kind: "Video", label: "Learn useEffect In 13 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=0ZJgIjIuY7U" },
              { kind: "Video", label: "Full React #14 — useEffect Hook (Net Ninja)", url: "https://www.youtube.com/watch?v=gv9ugDJ1ynU" }
            ]
          },
          {
            id: "r1-h-2",
            time: "~2h",
            text: "Day 4 PM — Scaling Component State with useReducer + useContext",
            guide: "Refactor multi-action UI state (filter/sort/cart) using a pure reducer function + typed Context provider.",
            links: [
              { kind: "Video", label: "Learn useReducer In 20 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=kK_Wqx3RnHk" },
              { kind: "Video", label: "React Hooks: useReducer Explained (Cosden Solutions)", url: "https://www.youtube.com/watch?v=rgp_iCVS8ys" },
              { kind: "Video", label: "Learn useContext In 13 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=5LrDIWkK_Bc" },
              { kind: "Video", label: "React Hooks: useContext Explained (Cosden Solutions)", url: "https://www.youtube.com/watch?v=HYKDUF8X3qI" }
            ]
          },
          {
            id: "r1-h-3",
            time: "~2.5h",
            text: "Day 5 — Build Custom Hooks (useDebounce, useLocalStorage & AbortController Fetch)",
            guide: "Write useDebounce<T>, useLocalStorage<T>, and useFetch<T> with AbortController cancellation from scratch without AI.",
            links: [
              { kind: "Video", label: "Learn Custom Hooks In 10 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=6ThXsUwLWvc" },
              { kind: "Video", label: "Custom Hooks Design Patterns (Cosden Solutions)", url: "https://www.youtube.com/watch?v=I2Bgi0Qcdvc" }
            ]
          }
        ],
        resources: [
          { kind: "Docs", label: "react.dev — You Might Not Need an Effect", url: "https://react.dev/learn/you-might-not-need-an-effect" },
          { kind: "Video", label: "useReducer (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=kK_Wqx3RnHk" },
          { kind: "Video", label: "Custom Hooks Patterns (Cosden)", url: "https://www.youtube.com/watch?v=I2Bgi0Qcdvc" }
        ]
      },
      {
        id: "r1-typescript-react",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 6–7",
        days: "Days 6–7 · Jan 21 – Jan 22",
        title: "TypeScript in React + LedgerPulse (RD Mitra) Code Audit",
        summary: "Type React components, events, generic hooks & discriminated unions, then audit LedgerPulse manually.",
        subtopics: [
          {
            id: "r1-ts-1",
            time: "~2.5h",
            text: "Day 6 AM — TypeScript Core Types, Interfaces, Unions & Generics Refresher",
            guide: "Review strict TypeScript types, narrowing, discriminated unions ('idle' | 'loading' | 'error' | 'success'), and utility types (Pick, Omit, Partial).",
            links: [
              { kind: "Video", label: "TypeScript Tutorial for Beginners (Programming with Mosh)", url: "https://www.youtube.com/watch?v=d56mG7DezGs" }
            ]
          },
          {
            id: "r1-ts-2",
            time: "~3h",
            text: "Day 6 PM – Day 7 AM — Type React Props, Events, useState, useRef & useReducer",
            guide: "Type React.ChangeEvent<HTMLInputElement>, FormEvent, ComponentProps<'button'>, and generic list/table components cleanly.",
            links: [
              { kind: "Video", label: "React & TypeScript Course (freeCodeCamp.org)", url: "https://www.youtube.com/watch?v=FJDVKeh7RJI" },
              { kind: "Video", label: "TypeScript in React Full Tutorial (freeCodeCamp.org)", url: "https://www.youtube.com/watch?v=aJP1AbZSqz8" }
            ]
          },
          {
            id: "r1-ts-3",
            time: "~2.5h",
            text: "Day 7 PM — LedgerPulse (RD Mitra) client/ Audit & Manual Component Rewrite",
            guide: "Open your LedgerPulse workspace locally, trace typed React components and shared schemas, and manually rewrite 2 components from scratch to prove 100% ownership.",
            links: [
              { kind: "Docs", label: "react.dev — Official Reference", url: "https://react.dev/learn" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "TypeScript Tutorial (Mosh)", url: "https://www.youtube.com/watch?v=d56mG7DezGs" },
          { kind: "Video", label: "React & TypeScript (freeCodeCamp)", url: "https://www.youtube.com/watch?v=FJDVKeh7RJI" },
          { kind: "Video", label: "TypeScript in React (freeCodeCamp)", url: "https://www.youtube.com/watch?v=aJP1AbZSqz8" }
        ]
      }
    ]
  },
  {
    id: "react-week-2",
    label: "PHASE 2 · REACT ZERO TO HERO · WEEK 02 (DAYS 8–14) · JAN 23 – JAN 29, 2027",
    startDate: "2027-01-23",
    endDate: "2027-01-29",
    phaseTag: "React Sprint Week 2",
    title: "React Zero to Hero (Part 2): Router, TanStack Query, Zod, Next.js, HubSpot React & Timed Drills",
    goal: "Master production React ecosystem (Routing, Query, Forms, Next.js App Router, Performance, HubSpot UI Extensions) + pass 4 timed live-coding drills.",
    topics: [
      {
        id: "r2-routing-query-forms",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 8–9",
        days: "Days 8–9 · Jan 23 – Jan 24",
        title: "React Router + TanStack React Query + React Hook Form & Zod",
        summary: "Own modern client routing, server-state caching/mutations, and type-safe schema-validated forms.",
        subtopics: [
          {
            id: "r2-q-1",
            time: "~2h",
            text: "Day 8 AM — React Router: Dynamic Routes, Nested Layouts & Params",
            guide: "Implement protected routes, nested <Outlet /> layouts, searchParams filtering, and 404 fallback pages.",
            links: [
              { kind: "Video", label: "React Router Complete Tutorial (Cosden Solutions)", url: "https://www.youtube.com/watch?v=oTIJunBa6MA" },
              { kind: "Video", label: "React Router in Depth #1 (Net Ninja)", url: "https://www.youtube.com/watch?v=OMQ2QARHPo0" },
              { kind: "Docs", label: "React Router Official Docs", url: "https://reactrouter.com/" }
            ]
          },
          {
            id: "r2-q-2",
            time: "~2.5h",
            text: "Day 8 PM — TanStack React Query: useQuery, useMutation, Query Keys & Invalidation",
            guide: "Eliminate manual fetch useEffects! Implement staleTime, cache keys, optimistic updates, and queryClient.invalidateQueries.",
            links: [
              { kind: "Video", label: "React Query Complete Tutorial (Cosden Solutions)", url: "https://www.youtube.com/watch?v=8K1N3fE-cDs" },
              { kind: "Video", label: "The Better Way to Use React Query (Cosden Solutions)", url: "https://www.youtube.com/watch?v=e2OC3aaiGhI" },
              { kind: "Video", label: "TanStack Query Full Course 2026 (PedroTech)", url: "https://www.youtube.com/watch?v=mqV5OvbyXcM" },
              { kind: "Docs", label: "TanStack Query Overview Docs", url: "https://tanstack.com/query/latest/docs/framework/react/overview" }
            ]
          },
          {
            id: "r2-q-3",
            time: "~2.5h",
            text: "Day 9 — React Hook Form + Zod + LedgerPulse End-to-End Trace",
            guide: "Build No-AI Mini Build #2: Validated Multi-Step Contractor Form using zodResolver, then trace every hook → Zod → Express → Drizzle flow in LedgerPulse.",
            links: [
              { kind: "Video", label: "React Hook Form (+ Zod) Tutorial (ByteGrad)", url: "https://www.youtube.com/watch?v=u6PQ5xZAv7Q" },
              { kind: "Video", label: "React Hook Form + Zod Tutorial (Cosden Solutions)", url: "https://www.youtube.com/watch?v=cc_xmawJ8Kg" },
              { kind: "Docs", label: "React Hook Form Get Started", url: "https://react-hook-form.com/get-started" },
              { kind: "Docs", label: "Zod Official Documentation", url: "https://zod.dev/" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "React Router (Cosden Solutions)", url: "https://www.youtube.com/watch?v=oTIJunBa6MA" },
          { kind: "Video", label: "React Query Complete Tutorial (Cosden)", url: "https://www.youtube.com/watch?v=8K1N3fE-cDs" },
          { kind: "Video", label: "React Hook Form + Zod (ByteGrad)", url: "https://www.youtube.com/watch?v=u6PQ5xZAv7Q" }
        ]
      },
      {
        id: "r2-nextjs-perf-hubspot",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 10–12",
        days: "Days 10–12 · Jan 25 – Jan 27",
        title: "Next.js App Router, Performance Hooks, HubSpot React UI Extensions & CrewLedger",
        summary: "Bridge full-stack Next.js architecture + React memoization directly into HubSpot CMS React & UI Extensions.",
        subtopics: [
          {
            id: "r2-n-1",
            time: "~3h",
            text: "Day 10 — Next.js App Router: Server vs Client Components, Routing & API Routes",
            guide: "Understand Server Component rendering boundaries, 'use client' directives, layouts, loading/error files, and /api route handlers.",
            links: [
              { kind: "Video", label: "Next.js App Router with TypeScript (Mosh)", url: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA" },
              { kind: "Video", label: "Next.js for Beginners Full Course (freeCodeCamp.org)", url: "https://www.youtube.com/watch?v=1WmNXEVia8I" },
              { kind: "Docs", label: "Next.js App Router Getting Started", url: "https://nextjs.org/docs/app/getting-started" },
              { kind: "Docs", label: "Server and Client Components Docs", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" }
            ]
          },
          {
            id: "r2-n-2",
            time: "~1.5h",
            text: "Day 11 AM — React Rendering Performance (useMemo, useCallback & Profiler)",
            guide: "Learn when memoization prevents expensive re-renders vs premature optimization, and profile real renders in React DevTools.",
            links: [
              { kind: "Video", label: "Learn useMemo In 10 Minutes (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=THL1OPn72vo" },
              { kind: "Video", label: "useMemo Explained (Cosden Solutions)", url: "https://www.youtube.com/watch?v=vpE9I_eqHdM" },
              { kind: "Docs", label: "react.dev — useMemo Reference", url: "https://react.dev/reference/react/useMemo" },
              { kind: "Docs", label: "react.dev — useCallback Reference", url: "https://react.dev/reference/react/useCallback" }
            ]
          },
          {
            id: "r2-n-3",
            time: "~3h",
            text: "Day 11 PM – Day 12 AM — HubSpot CMS React & CRM UI Extensions",
            guide: "Apply your React skills directly to HubSpot! Build a CRM UI Extension card calling a HubSpot Serverless Function and publish a clean public GitHub repo ('hubspot-cms-react-crm-bridge').",
            links: [
              { kind: "Video", label: "UI Extensions with React & Serverless (HubSpot Devs)", url: "https://www.youtube.com/watch?v=9YbeC027ic0" },
              { kind: "Video", label: "Using HubSpot React Components (HubSpot Devs)", url: "https://www.youtube.com/watch?v=Zsc1l3W2Gvo" },
              { kind: "Video", label: "React & HubSpot CMS (HubSpot Devs)", url: "https://www.youtube.com/watch?v=WIGwNPp-DkI" },
              { kind: "Docs", label: "HubSpot UI Extensions Overview", url: "https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/overview" },
              { kind: "Docs", label: "HubSpot CMS React Overview", url: "https://developers.hubspot.com/docs/cms/guides/react/overview" }
            ]
          },
          {
            id: "r2-n-4",
            time: "~2h",
            text: "Day 12 PM — CrewLedger (Mistri Khata) Architecture & RBAC Trace",
            guide: "Trace Next.js App Router, JWT HTTP-only cookie auth (jose), bcryptjs, Prisma/Drizzle PostgreSQL multi-tenant RBAC, and document your verbal walkthrough notes (keep repo private).",
            links: [
              { kind: "Docs", label: "Next.js App Router Architecture Docs", url: "https://nextjs.org/docs/app" }
            ]
          }
        ],
        resources: [
          { kind: "Video", label: "Next.js App Router + TS (Mosh)", url: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA" },
          { kind: "Video", label: "HubSpot React UI Extensions", url: "https://www.youtube.com/watch?v=9YbeC027ic0" },
          { kind: "Docs", label: "Next.js Server & Client Components", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" }
        ]
      },
      {
        id: "r2-interview-hero",
        track: "react-hero",
        trackLabel: "Phase 2 · React Days 13–14",
        days: "Days 13–14 · Jan 28 – Jan 29",
        title: "4 Timed 35-Min Zero-AI React Coding Drills + Loom Architecture Demos",
        summary: "Graduate to interview-ready Hero stage by solving classic frontend machine-coding prompts cold under timer pressure.",
        subtopics: [
          {
            id: "r2-d-1",
            time: "~2h",
            text: "Day 13 AM — Timed Drill #1 & #2 (Debounced Autocomplete + Sortable/Paginated Table)",
            guide: "Set a 35-min timer per drill (Zero AI): (1) Debounced async search dropdown with ArrowUp/ArrowDown/Enter keyboard nav; (2) Typed sortable, filterable paginated data table.",
            links: [
              { kind: "Docs", label: "JavaScript.info — Async, Promises & Fetch", url: "https://javascript.info/async" },
              { kind: "Platform", label: "GreatFrontEnd Practice Prompts", url: "https://www.greatfrontend.com/" }
            ]
          },
          {
            id: "r2-d-2",
            time: "~2h",
            text: "Day 13 PM — Timed Drill #3 & #4 (Optimistic UI Toggle + Accessible Modal Dialog)",
            guide: "Set a 35-min timer per drill (Zero AI): (3) Optimistic row toggle with automatic rollback on simulated API error; (4) Accessible Modal with Escape key, backdrop click & focus trap.",
            links: [
              { kind: "Docs", label: "react.dev — Managing State & Refs", url: "https://react.dev/learn/escape-hatches" }
            ]
          },
          {
            id: "r2-d-3",
            time: "~2h",
            text: "Day 14 — Record Loom #2 (HubSpot React + API) & Loom #3 (CrewLedger & LedgerPulse)",
            guide: "Record two crisp 90-second founder-friendly walkthroughs demoing your public HubSpot CMS React + UI Extension repo and sanitized CrewLedger/LedgerPulse architecture.",
            links: [
              { kind: "Tool", label: "Loom Free Screen Recorder", url: "https://www.loom.com/" }
            ]
          }
        ],
        resources: [
          { kind: "Docs", label: "JavaScript.info Async", url: "https://javascript.info/async" },
          { kind: "Platform", label: "GreatFrontEnd", url: "https://www.greatfrontend.com/" },
          { kind: "Tool", label: "Loom", url: "https://www.loom.com/" }
        ]
      }
    ]
  },

  /* =========================================================
     PHASE 3: HIGH-TICKET GLOBAL OUTREACH LAUNCH
     ========================================================= */
  {
    id: "week-7-launch",
    label: "PHASE 3 · LAUNCH SPRINT · JAN 30 – FEB 5, 2027",
    startDate: "2027-01-30",
    endDate: "2027-02-05",
    phaseTag: "Phase 3 Global Launch",
    title: "High-Ticket Global Remote Consultant Outreach & Interview Pipeline",
    goal: "Convert your complete CRO + HubSpot + React Zero-to-Hero portfolio & Looms into ₹60–80+ LPA ($70k–$95k+ USD / $40–$65+/hr) interviews.",
    topics: [
      {
        id: "p3-outreach",
        track: "launch-ops",
        trackLabel: "Phase 3 · Outreach",
        days: "Daily Sprint · Jan 30 – Feb 5",
        title: "Direct CRO/HubSpot Partner Outreach + International Consultant Applications",
        summary: "Skip low-rate commodity gigs; pitch US/UK/EU/AU decision-makers directly with your 90-second Looms.",
        subtopics: [
          {
            id: "p3-o-1",
            time: "~2h",
            text: "Step 1: Sync Portfolio, Resumes, LinkedIn, GitHub & Gravatar Signals",
            guide: "Verify rahuld.me, your 3 tailored PDFs, LinkedIn, GitHub README, and Gravatar showcase your new HubSpot React bridge repo, GA4/GTM skills, and CrewLedger/LedgerPulse.",
            links: [
              { kind: "Portfolio", label: "rahuld.me Live Portfolio", url: "https://rahuld.me/" }
            ]
          },
          {
            id: "p3-o-2",
            time: "~2.5h",
            text: "Step 2: Curate 20+ Global CRO Agencies & 30+ Elite/Diamond HubSpot Partners",
            guide: "Filter HubSpot Solutions Directory by US/UK/EU/AU agencies hiring remote technical consultants and extract Engineering/CRO Lead LinkedIn contacts.",
            links: [
              { kind: "Directory", label: "HubSpot Solutions Partner Directory", url: "https://ecosystem.hubspot.com/marketplace/solutions" }
            ]
          },
          {
            id: "p3-o-3",
            time: "~1.5h/day",
            text: "Step 3: Send 5 Personalized Outreach Pitches/Day + Target $40+/hr Global Roles",
            guide: "Lead with: 5 yrs US Remote Spiralyze CRO/HubSpot production experience + direct link to your 90s Loom walkthrough + independent Software Consultant availability.",
            links: [
              { kind: "Jobs", label: "We Work Remotely", url: "https://weworkremotely.com/" },
              { kind: "Jobs", label: "Remotive Remote Dev Jobs", url: "https://remotive.com/" }
            ]
          }
        ],
        resources: [
          { kind: "Directory", label: "HubSpot Solutions Directory", url: "https://ecosystem.hubspot.com/marketplace/solutions" },
          { kind: "Jobs", label: "We Work Remotely", url: "https://weworkremotely.com/" },
          { kind: "Jobs", label: "Remotive", url: "https://remotive.com/" }
        ]
      }
    ]
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        parents: parsed.parents || {},
        subs: parsed.subs || {},
        notes: parsed.notes || {}
      };
    }
  } catch {}
  return { parents: {}, subs: {}, notes: {} };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

let state = loadState();
let activeTrack = "all";
let activeStatus = "all";
let searchQuery = "";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function todayLocalISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getTopicBlob(topic) {
  const linkLabels = (topic.subtopics || []).flatMap((s) => (s.links || []).map((l) => l.label));
  return [
    topic.title,
    topic.summary,
    topic.days,
    ...topic.subtopics.map((s) => `${s.text} ${s.guide || ""}`),
    ...linkLabels,
    ...(topic.resources || []).map((r) => r.label)
  ]
    .join(" ")
    .toLowerCase();
}

function renderPlan() {
  const container = document.getElementById("weeks-container");
  if (!container) return;

  const todayISO = todayLocalISO();
  const q = searchQuery.trim().toLowerCase();
  let visibleWeeksCount = 0;

  const html = STUDY_PLAN.map((week) => {
    const isCurrentWeek = todayISO >= week.startDate && todayISO <= week.endDate;

    const topicCards = week.topics
      .map((topic) => {
        const parentChecked = !!state.parents[topic.id];
        const trackMatch = activeTrack === "all" || topic.track === activeTrack;
        const statusMatch =
          activeStatus === "all" ||
          (activeStatus === "completed" && parentChecked) ||
          (activeStatus === "pending" && !parentChecked);

        const queryMatch = !q || getTopicBlob(topic).includes(q);
        const showTopic = trackMatch && statusMatch && queryMatch;

        const doneSubs = topic.subtopics.filter((s) => !!state.subs[s.id]).length;
        const badgeClass =
          topic.track === "phase-1"
            ? "badge--track-a"
            : topic.track === "react-hero"
              ? "badge--track-b"
              : "badge--extra";

        const subHtml = topic.subtopics
          .map((sub, idx) => {
            const subChecked = !!state.subs[sub.id];
            const stepNum = String(idx + 1).padStart(2, "0");
            const stepLinksHtml = (sub.links || [])
              .map((lnk) => {
                const isVideo = lnk.kind === "Video";
                const kindClass = isVideo ? "" : "resource-kind--doc";
                return `
                  <a class="resource-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
                    <span class="resource-kind ${kindClass}">${escapeHtml(lnk.kind)}</span>
                    <span>${escapeHtml(lnk.label)} ↗</span>
                  </a>
                `;
              })
              .join("");

            return `
              <li class="subtopic-item ${subChecked ? "is-completed" : ""}" data-sub-item="${sub.id}">
                <label class="subtopic-label">
                  <input
                    type="checkbox"
                    class="custom-check custom-check--sub"
                    data-sub-id="${sub.id}"
                    ${subChecked ? "checked" : ""}
                  />
                  <span class="subtopic-body">
                    <span class="step-meta">
                      <span class="step-num">STEP ${stepNum}</span>
                      ${sub.time ? `<span class="step-time">${escapeHtml(sub.time)}</span>` : ""}
                    </span>
                    <span class="subtopic-text">${escapeHtml(sub.text)}</span>
                    ${sub.guide ? `<p class="step-guide">${escapeHtml(sub.guide)}</p>` : ""}
                  </span>
                </label>
                ${stepLinksHtml ? `<div class="step-links">${stepLinksHtml}</div>` : ""}
              </li>
            `;
          })
          .join("");

        const resHtml = (topic.resources || [])
          .map((res) => {
            const kindClass = res.kind === "Video" ? "" : "resource-kind--doc";
            return `
              <a class="resource-link" href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">
                <span class="resource-kind ${kindClass}">${escapeHtml(res.kind)}</span>
                <span>${escapeHtml(res.label)} ↗</span>
              </a>
            `;
          })
          .join("");

        const noteVal = state.notes[topic.id] || "";

        return `
          <article class="topic-card ${parentChecked ? "is-completed" : ""} ${showTopic ? "" : "is-hidden"}" data-topic-id="${topic.id}">
            <div class="topic-head">
              <label class="parent-check-label">
                <input
                  type="checkbox"
                  class="custom-check"
                  data-parent-id="${topic.id}"
                  ${parentChecked ? "checked" : ""}
                />
                <span class="topic-title-wrap">
                  <span class="topic-meta">
                    <span class="badge ${badgeClass}">${escapeHtml(topic.trackLabel)}</span>
                    <span>${escapeHtml(topic.days)}</span>
                  </span>
                  <span class="topic-title">${escapeHtml(topic.title)}</span>
                  <p class="topic-summary">${escapeHtml(topic.summary)}</p>
                </span>
              </label>
              <span class="sub-progress-pill" data-sub-count="${topic.id}">${doneSubs} / ${topic.subtopics.length} steps covered</span>
            </div>

            <ul class="subtopics-list" aria-label="Step-by-step guide for ${escapeHtml(topic.title)}">
              ${subHtml}
            </ul>

            ${
              resHtml
                ? `<div class="resources-box">
                    <span class="resources-label">TOPIC QUICK BOOKMARKS //</span>
                    ${resHtml}
                  </div>`
                : ""
            }

            <textarea
              class="topic-notes"
              data-note-id="${topic.id}"
              placeholder="Optional notes, GitHub repo links, or Loom takeaways for this topic..."
              aria-label="Notes for ${escapeHtml(topic.title)}"
            >${escapeHtml(noteVal)}</textarea>
          </article>
        `;
      })
      .join("");

    const hasVisibleTopic = week.topics.some((topic) => {
      const parentChecked = !!state.parents[topic.id];
      const trackMatch = activeTrack === "all" || topic.track === activeTrack;
      const statusMatch =
        activeStatus === "all" ||
        (activeStatus === "completed" && parentChecked) ||
        (activeStatus === "pending" && !parentChecked);
      return trackMatch && statusMatch && (!q || getTopicBlob(topic).includes(q));
    });

    if (!hasVisibleTopic) return "";
    visibleWeeksCount += 1;

    const weekDoneParents = week.topics.filter((t) => !!state.parents[t.id]).length;

    return `
      <section class="week-section" id="${week.id}">
        <header class="week-header">
          <div class="week-header__left">
            <div class="week-kicker">
              <span>${escapeHtml(week.label)}</span>
              ${week.phaseTag ? `<span class="badge badge--phase-gate">${escapeHtml(week.phaseTag)}</span>` : ""}
              ${isCurrentWeek ? '<span class="badge badge--today">CURRENT WEEK</span>' : ""}
            </div>
            <h2 class="week-title">${escapeHtml(week.title)}</h2>
            <p class="week-goal">${escapeHtml(week.goal)}</p>
          </div>
          <div class="week-header__right">
            <span class="week-progress" data-week-progress="${week.id}">${weekDoneParents} / ${week.topics.length} topics done</span>
          </div>
        </header>
        <div class="topics-grid">
          ${topicCards}
        </div>
      </section>
    `;
  }).join("");

  container.innerHTML =
    visibleWeeksCount > 0
      ? html
      : `<div class="empty-state">No topics match the current filter/search. Clear filters to view your full plan.</div>`;

  updateMetrics();
}

function updateMetrics() {
  const allTopics = STUDY_PLAN.flatMap((w) => w.topics);
  const allSubs = allTopics.flatMap((t) => t.subtopics);

  const doneParents = allTopics.filter((t) => !!state.parents[t.id]).length;
  const doneSubs = allSubs.filter((s) => !!state.subs[s.id]).length;

  const totalItems = allTopics.length + allSubs.length;
  const totalDone = doneParents + doneSubs;
  const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

  const pctEl = document.getElementById("metric-overall-pct");
  const parentsEl = document.getElementById("metric-parents");
  const subsEl = document.getElementById("metric-subs");
  const barEl = document.getElementById("overall-bar");

  if (pctEl) pctEl.textContent = `${pct}%`;
  if (parentsEl) parentsEl.textContent = `${doneParents} / ${allTopics.length}`;
  if (subsEl) subsEl.textContent = `${doneSubs} / ${allSubs.length}`;
  if (barEl) barEl.style.width = `${pct}%`;

  STUDY_PLAN.forEach((week) => {
    const wp = document.querySelector(`[data-week-progress="${week.id}"]`);
    if (wp) {
      const doneW = week.topics.filter((t) => !!state.parents[t.id]).length;
      wp.textContent = `${doneW} / ${week.topics.length} topics done`;
    }
    week.topics.forEach((topic) => {
      const sp = document.querySelector(`[data-sub-count="${topic.id}"]`);
      if (sp) {
        const doneS = topic.subtopics.filter((s) => !!state.subs[s.id]).length;
        sp.textContent = `${doneS} / ${topic.subtopics.length} steps covered`;
      }
    });
  });
}

function initInteractions() {
  const container = document.getElementById("weeks-container");
  if (!container) return;

  // Strictly manual independent checkbox handling for parent & sub-elements
  container.addEventListener("change", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;

    const parentId = target.dataset.parentId;
    const subId = target.dataset.subId;

    if (parentId) {
      if (target.checked) {
        state.parents[parentId] = new Date().toISOString();
      } else {
        delete state.parents[parentId];
      }
      saveState(state);
      const card = target.closest(".topic-card");
      if (card) card.classList.toggle("is-completed", target.checked);
      updateMetrics();
      return;
    }

    if (subId) {
      if (target.checked) {
        state.subs[subId] = new Date().toISOString();
      } else {
        delete state.subs[subId];
      }
      saveState(state);
      const li = target.closest(".subtopic-item");
      if (li) li.classList.toggle("is-completed", target.checked);
      updateMetrics();
    }
  });

  // Auto-save per-topic notes
  container.addEventListener("input", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLTextAreaElement)) return;
    const noteId = target.dataset.noteId;
    if (!noteId) return;
    if (target.value.trim()) {
      state.notes[noteId] = target.value;
    } else {
      delete state.notes[noteId];
    }
    saveState(state);
  });

  // Filters
  document.querySelectorAll("[data-track-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTrack = btn.dataset.trackFilter || "all";
      document.querySelectorAll("[data-track-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan();
    });
  });

  document.querySelectorAll("[data-status-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStatus = btn.dataset.statusFilter || "all";
      document.querySelectorAll("[data-status-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan();
    });
  });

  const searchInput = document.getElementById("study-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderPlan();
    });
  }

  // Export JSON backup
  const exportBtn = document.getElementById("btn-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rahul-study-progress-${todayLocalISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Import JSON backup
  const importInput = document.getElementById("import-file");
  const importBtn = document.getElementById("btn-import");
  if (importBtn && importInput) {
    importBtn.addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", async () => {
      const file = importInput.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        state = {
          parents: parsed.parents || {},
          subs: parsed.subs || {},
          notes: parsed.notes || {}
        };
        saveState(state);
        renderPlan();
      } catch {
        alert("Invalid progress backup JSON file.");
      }
      importInput.value = "";
    });
  }

  // Reset progress
  const resetBtn = document.getElementById("btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (!confirm("Clear all checked topics, sub-items, and notes in this browser?")) return;
      state = { parents: {}, subs: {}, notes: {} };
      saveState(state);
      renderPlan();
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById("btn-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
    });
  }
}

renderPlan();
initInteractions();
