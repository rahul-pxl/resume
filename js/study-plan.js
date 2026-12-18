const STORAGE_KEY = "rahul-study-tracker-v1";
const THEME_KEY = "rahuld-theme";

/**
 * Parallel Study Schedule starting tomorrow: Saturday, Dec 19, 2026
 * Track A: CRO / GTM / HubSpot Developer / Webflow / Core Web Vitals / Outreach
 * Track B: Modern React + TypeScript + CrewLedger (Mistri Khata) & LedgerPulse (RD Mitra) Mastery
 * Extra:   HubSpot CRM Ops, Reporting, Make & Zapier
 */
const STUDY_PLAN = [
  {
    id: "week-1",
    label: "WEEK 01 · DEC 19 – DEC 25, 2026",
    startDate: "2026-12-19",
    endDate: "2026-12-25",
    title: "GTM + GA4 Event Tracking  //  Modern React Core (Zero-AI)",
    goal: "Close the basic-GTM gap in 7 days while resetting React fundamentals without AI autocomplete.",
    topics: [
      {
        id: "w1-gtm-ga4",
        track: "track-a",
        trackLabel: "Track A · CRO & Analytics",
        days: "Dec 19 – Dec 21 (Sat–Mon)",
        title: "GTM Container, dataLayer.push() & GA4 DebugView",
        summary: "Own client-side experiment event tracking from variant impression through CTA and form conversion.",
        subtopics: [
          { id: "w1-gtm-1", text: "Understand GTM Tags, Triggers, Data Layer Variables (DLVs), and container snippet order" },
          { id: "w1-gtm-2", text: "Practice window.dataLayer.push({ event: 'ab_test_impression', ... }) syntax cleanly" },
          { id: "w1-gtm-3", text: "Configure GA4 Event Tags + Custom Event Triggers in a free test GTM container" },
          { id: "w1-gtm-4", text: "Fire simulated A/B test impression + CTA click + form submit events on local page" },
          { id: "w1-gtm-5", text: "Verify live payloads in GTM Preview Mode + GA4 DebugView and save a clean GitHub Gist" }
        ],
        resources: [
          { kind: "Video", label: "Google Tag Manager Tutorial for Beginners (Analytics Mania)", url: "https://www.youtube.com/watch?v=hc4EOTiCpA4" },
          { kind: "Video", label: "Data Layer in GTM Tutorial with Examples (Analytics Mania)", url: "https://www.youtube.com/watch?v=hyZQLQITeV4" },
          { kind: "Video", label: "How to Install Google Analytics 4 (Analytics Mania)", url: "https://www.youtube.com/watch?v=oxkawKfekKw" },
          { kind: "Docs", label: "MeasureSchool Free Guides", url: "https://measureschool.com" }
        ]
      },
      {
        id: "w1-react-core",
        track: "track-b",
        trackLabel: "Track B · React Reset",
        days: "Dec 19 – Dec 25 (Parallel Daily · 1 hr/day)",
        title: "React Fundamentals Reset: Components, State & Forms (No AI)",
        summary: "Rebuild React mental models from first principles so you never blank in early interviews.",
        subtopics: [
          { id: "w1-react-1", text: "Read react.dev/learn: Describing the UI (JSX rules, props, conditional rendering, keys)" },
          { id: "w1-react-2", text: "Rebuild a filterable project card grid with category pills using pure React state" },
          { id: "w1-react-3", text: "Read react.dev/learn: Adding Interactivity & Managing State (immutability, lifting state)" },
          { id: "w1-react-4", text: "Build controlled multi-field forms with validation errors without external libraries" },
          { id: "w1-react-5", text: "No-AI Mini Build #1: Expense/Deposit Quick Entry Table with live search, category tabs & running total" }
        ],
        resources: [
          { kind: "Docs", label: "Official React Docs — Learn React", url: "https://react.dev/learn" },
          { kind: "Video", label: "React Tutorial Full Course — Beginner to Pro (SuperSimpleDev)", url: "https://www.youtube.com/watch?v=TtPXvEcE11E" },
          { kind: "Video", label: "React Full Course for Free (Bro Code)", url: "https://www.youtube.com/watch?v=CgkZ7MvWUAA" }
        ]
      }
    ]
  },
  {
    id: "week-2",
    label: "WEEK 02 · DEC 26, 2026 – JAN 1, 2027",
    startDate: "2026-12-26",
    endDate: "2027-01-01",
    title: "HubSpot APIs & Private Apps  //  TypeScript in React & Hooks",
    goal: "Move beyond Design Manager into HubSpot REST APIs/CLI while typing React components cleanly.",
    topics: [
      {
        id: "w2-hubspot-api",
        track: "track-a",
        trackLabel: "Track A · HubSpot Dev",
        days: "Dec 26 – Jan 1",
        title: "HubSpot CMS Certification, Private Apps, OAuth & REST API Lead Sync",
        summary: "Bridge HubSpot CMS builds into CRM object integrations and rate-limited backend webhooks.",
        subtopics: [
          { id: "w2-hs-1", text: "Complete HubSpot Academy: HubSpot CMS for Developers (using free developer test portal)" },
          { id: "w2-hs-2", text: "Complete HubSpot Academy: Integrating with HubSpot I (Foundations)" },
          { id: "w2-hs-3", text: "Configure HubSpot Developer Projects + Private App scopes and hs CLI project scaffolding" },
          { id: "w2-hs-4", text: "Build a Node.js REST API webhook script syncing form leads into HubSpot Contacts & Deals" },
          { id: "w2-hs-5", text: "Add contact email deduplication lookup + 429 rate-limit exponential backoff retry" }
        ],
        resources: [
          { kind: "Course", label: "HubSpot Academy (CMS for Devs & Integrations)", url: "https://academy.hubspot.com" },
          { kind: "Docs", label: "Create Private Apps with Projects", url: "https://developers.hubspot.com/docs/platform/create-private-apps-projects" },
          { kind: "Docs", label: "HubSpot CMS CLI Commands", url: "https://developers.hubspot.com/docs/cms/guides/getting-started/cli-commands" }
        ]
      },
      {
        id: "w2-react-ts",
        track: "track-b",
        trackLabel: "Track B · TypeScript + Hooks",
        days: "Dec 26 – Jan 1 (Parallel)",
        title: "TypeScript in React, Hooks (useEffect/useRef) & LedgerPulse Code Audit",
        summary: "Master typed props/events, Effect cleanup, and trace real components inside LedgerPulse (RD Mitra).",
        subtopics: [
          { id: "w2-ts-1", text: "Type props, union state ('idle' | 'loading' | 'error' | 'success'), ChangeEvent & FormEvent" },
          { id: "w2-ts-2", text: "Study react.dev Escape Hatches: when NOT to use useEffect + cleanup patterns" },
          { id: "w2-ts-3", text: "Write custom hooks without AI: useDebounce and useLocalStorage with TypeScript generics" },
          { id: "w2-ts-4", text: "Implement fetch with AbortController cancellation + race-condition guard" },
          { id: "w2-ts-5", text: "Audit LedgerPulse (RD Mitra) client/ components and rewrite 2 UI components manually to verify understanding" }
        ],
        resources: [
          { kind: "Video", label: "TypeScript in React — Full Tutorial (freeCodeCamp)", url: "https://www.youtube.com/watch?v=aJP1AbZSqz8" },
          { kind: "Video", label: "React & TypeScript — Course for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=FJDVKeh7RJI" },
          { kind: "Docs", label: "React Docs — Escape Hatches & Effects", url: "https://react.dev/learn/escape-hatches" }
        ]
      }
    ]
  },
  {
    id: "week-3",
    label: "WEEK 03 · JAN 2 – JAN 8, 2027",
    startDate: "2027-01-02",
    endDate: "2027-01-08",
    title: "HubSpot CMS React & UI Extensions  //  TanStack Query & Zod",
    goal: "Unite HubSpot CRM UI Extensions with React Query and shared Zod validation patterns.",
    topics: [
      {
        id: "w3-hubspot-react",
        track: "track-a",
        trackLabel: "Track A · HubSpot CMS React",
        days: "Jan 2 – Jan 8",
        title: "HubSpot CMS React, Serverless Functions, UI Extensions & Ops Hub",
        summary: "Ship one public HubSpot CMS React + CRM UI Extension bridge repo on GitHub.",
        subtopics: [
          { id: "w3-hsr-1", text: "Read HubSpot CMS React Overview + Create UI Extensions in Private App docs" },
          { id: "w3-hsr-2", text: "Study Serverless Functions & Operations Hub Custom Code Workflow Actions" },
          { id: "w3-hsr-3", text: "Build a custom CRM UI Extension card in React powered by a HubSpot Serverless Function" },
          { id: "w3-hsr-4", text: "Build a CMS React interactive island module with styled fields.json config" },
          { id: "w3-hsr-5", text: "Publish clean public GitHub repo (hubspot-cms-react-crm-bridge) with architecture README" }
        ],
        resources: [
          { kind: "Video", label: "Building UI Extensions with React & Serverless (HubSpot Devs)", url: "https://www.youtube.com/watch?v=9YbeC027ic0" },
          { kind: "Video", label: "Using HubSpot React Components for UI Extensions", url: "https://www.youtube.com/watch?v=Zsc1l3W2Gvo" },
          { kind: "Video", label: "Building Faster & Smarter: React and HubSpot CMS", url: "https://www.youtube.com/watch?v=WIGwNPp-DkI" },
          { kind: "Docs", label: "HubSpot CMS React Overview", url: "https://developers.hubspot.com/docs/cms/guides/react/overview" },
          { kind: "Docs", label: "Serverless Functions & Custom Code Actions", url: "https://developers.hubspot.com/docs/platform/serverless-functions-overview" }
        ]
      },
      {
        id: "w3-query-zod",
        track: "track-b",
        trackLabel: "Track B · State & Data",
        days: "Jan 2 – Jan 8 (Parallel)",
        title: "Context + useReducer, TanStack React Query & React Hook Form + Zod",
        summary: "Trace end-to-end typed client-to-server data flows in LedgerPulse & CrewLedger.",
        subtopics: [
          { id: "w3-qz-1", text: "Build a clean auth/filter Context + useReducer without unnecessary re-renders" },
          { id: "w3-qz-2", text: "Master TanStack Query: useQuery, useMutation, queryKeys, staleTime & invalidateQueries" },
          { id: "w3-qz-3", text: "Pair React Hook Form with Zod schemas for typed runtime validation" },
          { id: "w3-qz-4", text: "Trace every hook, Zod schema, Express route & Drizzle query inside LedgerPulse (RD Mitra)" },
          { id: "w3-qz-5", text: "No-AI Mini Build #2: Multi-step Validated Contractor Form with localStorage sync queue" }
        ],
        resources: [
          { kind: "Video", label: "TanStack Query Full Course (useQuery, useMutation, Caching)", url: "https://www.youtube.com/watch?v=mqV5OvbyXcM" },
          { kind: "Video", label: "TanStack Query — Masterclass Walkthrough", url: "https://www.youtube.com/watch?v=mPaCnwpFvZY" },
          { kind: "Docs", label: "TanStack Query Official Docs", url: "https://tanstack.com/query/latest/docs/framework/react/overview" }
        ]
      }
    ]
  },
  {
    id: "week-4",
    label: "WEEK 04 · JAN 9 – JAN 15, 2027",
    startDate: "2027-01-09",
    endDate: "2027-01-15",
    title: "Webflow CMS & Core Web Vitals  //  Next.js App Router & Full-Stack",
    goal: "Complete Growth Web stack (Webflow + CWV) and master CrewLedger Next.js + PostgreSQL architecture.",
    topics: [
      {
        id: "w4-webflow-cwv",
        track: "track-a",
        trackLabel: "Track A · Growth & Perf",
        days: "Jan 9 – Jan 15",
        title: "Webflow 101, Webflow CMS & Core Web Vitals (LCP, INP, CLS)",
        summary: "Translate your anti-flicker CRO speed discipline into verifiable Core Web Vitals optimization.",
        subtopics: [
          { id: "w4-wf-1", text: "Complete Webflow 101 essentials & responsive grid/flexbox layout workflow" },
          { id: "w4-wf-2", text: "Build a dynamic Webflow CMS Collection + Collection Page in free workspace" },
          { id: "w4-wf-3", text: "Read Google web.dev/learn/performance (Critical Rendering Path, LCP, INP, CLS)" },
          { id: "w4-wf-4", text: "Audit rahuld.me on Chrome DevTools Performance Panel + PageSpeed Insights (fix any regressions)" }
        ],
        resources: [
          { kind: "Video", label: "Learn Webflow in 16 Minutes (Crash Course)", url: "https://www.youtube.com/watch?v=vvyPj5bTcgQ" },
          { kind: "Video", label: "Intro to Webflow CMS (Official Webflow)", url: "https://www.youtube.com/watch?v=brrC1W6LXRk" },
          { kind: "Video", label: "Monitor Live Core Web Vitals in Chrome DevTools", url: "https://www.youtube.com/watch?v=M5oe010pYbA" },
          { kind: "Video", label: "Debugging Core Web Vitals with Chrome DevTools", url: "https://www.youtube.com/watch?v=M3lA6tJx-a4" },
          { kind: "Docs", label: "Google web.dev — Learn Performance", url: "https://web.dev/learn/performance" }
        ]
      },
      {
        id: "w4-nextjs-arch",
        track: "track-b",
        trackLabel: "Track B · Next.js + DB",
        days: "Jan 9 – Jan 15 (Parallel)",
        title: "Next.js App Router, JWT Auth, Prisma/Drizzle & CrewLedger Audit",
        summary: "Own every server/client boundary, RBAC check, and database migration in CrewLedger (Mistri Khata).",
        subtopics: [
          { id: "w4-nx-1", text: "Understand Server Components vs 'use client', layouts, loading states & /api route handlers" },
          { id: "w4-nx-2", text: "Trace JWT HTTP-only cookie auth (jose) + bcryptjs + multi-tenant RBAC in CrewLedger" },
          { id: "w4-nx-3", text: "Trace Prisma & Drizzle PostgreSQL schemas, joins, indexes, and Docker setup" },
          { id: "w4-nx-4", text: "Prepare sanitized demo environment/walkthrough notes (keep source private)" }
        ],
        resources: [
          { kind: "Video", label: "Next.js Tutorial for Beginners (App Router + TypeScript)", url: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA" },
          { kind: "Docs", label: "Next.js Official App Router Docs", url: "https://nextjs.org/docs/app" }
        ]
      }
    ]
  },
  {
    id: "week-5",
    label: "WEEK 05 · JAN 16 – JAN 22, 2027",
    startDate: "2027-01-16",
    endDate: "2027-01-22",
    title: "Timed React Coding Drills  //  Loom Demos & Interview Readiness",
    goal: "Become interview-cold ready on React UI coding + produce 3 high-converting 60–90s Loom walkthroughs.",
    topics: [
      {
        id: "w5-react-drills",
        track: "track-b",
        trackLabel: "Track B · Interview Drills",
        days: "Jan 16 – Jan 20",
        title: "4 Timed 35-Min React Live-Coding UI Challenges (Zero AI)",
        summary: "Solve classic senior frontend machine-coding prompts cleanly under timer pressure.",
        subtopics: [
          { id: "w5-dr-1", text: "Drill 1: Debounced async autocomplete search with keyboard ArrowUp/Down/Enter support" },
          { id: "w5-dr-2", text: "Drill 2: Sortable, filterable, client-side paginated data table in TypeScript" },
          { id: "w5-dr-3", text: "Drill 3: Optimistic UI toggle/edit row with rollback on simulated API error" },
          { id: "w5-dr-4", text: "Drill 4: Accessible Modal Dialog with Escape close, backdrop click & focus trap" },
          { id: "w5-dr-5", text: "Whiteboard Drill: Explain HubSpot Webhook Retry + CrewLedger Multi-Tenant RBAC out loud" }
        ],
        resources: [
          { kind: "Docs", label: "GreatFrontEnd Free Study Guides / Practice", url: "https://www.greatfrontend.com" },
          { kind: "Docs", label: "JavaScript.info — Async, DOM & Browser Internals", url: "https://javascript.info" }
        ]
      },
      {
        id: "w5-loom-pack",
        track: "track-a",
        trackLabel: "Track A · Proof & Packaging",
        days: "Jan 21 – Jan 22",
        title: "Record 3× 90-Second Loom Architecture Demos & Sync Profiles",
        summary: "Create high-trust async video proof US/EU founders & engineering managers actually watch.",
        subtopics: [
          { id: "w5-lm-1", text: "Record Loom #1: Flicker-Free CRO + Asana→Figma→DevTools AI QA + GTM/GA4 Demo (90s)" },
          { id: "w5-lm-2", text: "Record Loom #2: HubSpot CMS React + Private App REST API / Serverless Demo (90s)" },
          { id: "w5-lm-3", text: "Record Loom #3: CrewLedger & LedgerPulse Architecture Walkthrough (90s)" },
          { id: "w5-lm-4", text: "Verify LinkedIn, MyGreenhouse, Wellfound & rahuld.me resumes match cleanly" }
        ],
        resources: [
          { kind: "Docs", label: "Loom Free Screen Recorder", url: "https://www.loom.com" }
        ]
      }
    ]
  },
  {
    id: "week-6",
    label: "WEEK 06 · JAN 23 – JAN 29, 2027",
    startDate: "2027-01-23",
    endDate: "2027-01-29",
    title: "High-Ticket Global Remote Consultant Outreach Sprint",
    goal: "Convert skills + proof into ₹60–80+ LPA ($70k–$95k+ USD / $40–$65+/hr) interviews & retainers.",
    topics: [
      {
        id: "w6-outreach",
        track: "track-a",
        trackLabel: "Track A · Outreach",
        days: "Jan 23 – Jan 29 (Daily Habit)",
        title: "Direct CRO/HubSpot Partner Outreach + High-Rate International Applications",
        summary: "Skip low-rate commodity gigs; target decision-makers hiring remote international consultants.",
        subtopics: [
          { id: "w6-out-1", text: "Build list of 20+ US/UK/EU/AU CRO Agencies + 30+ Elite/Diamond HubSpot Partners" },
          { id: "w6-out-2", text: "Send 5 personalized LinkedIn/email pitches daily (5 yrs Spiralyze + Loom + Software Consultant framing)" },
          { id: "w6-out-3", text: "Apply selectively to Worldwide / India-Eligible $40+/hr or $70k+ Frontend/HubSpot/Full-Stack roles" },
          { id: "w6-out-4", text: "Track reply rates, refine pitch/portfolio hooks, and prep technical screen feedback loops" }
        ],
        resources: [
          { kind: "Docs", label: "HubSpot Solutions Directory (Partner Agencies)", url: "https://ecosystem.hubspot.com/marketplace/solutions" },
          { kind: "Docs", label: "We Work Remotely / Remotive / Working Nomads", url: "https://weworkremotely.com" }
        ]
      }
    ]
  },
  {
    id: "extra-modules",
    label: "EXTRA LEARNINGS · JAN 30, 2027+ (OPTIONAL EXPANSION)",
    startDate: "2027-01-30",
    endDate: "2027-02-06",
    title: "HubSpot CRM Ops, Reporting & No-Code Automation (Make / Zapier)",
    goal: "Unlock HubSpot Marketing Ops, RevOps, CRM Specialist & No-Code Integration opportunities.",
    topics: [
      {
        id: "extra-e1-crm-workflows",
        track: "extra",
        trackLabel: "Extra · CRM & Marketing Ops",
        days: "Optional Module E1",
        title: "Advanced HubSpot Workflows, Email Marketing, Properties, Pipelines & Segmentation",
        summary: "Master CRM data configuration, lifecycle automation, and nurture campaigns in a free test portal.",
        subtopics: [
          { id: "ex-e1-1", text: "Workflows: branching if/then, delays, enrollment/re-enrollment triggers, goals & suppression lists" },
          { id: "ex-e1-2", text: "Email Marketing: automated nurture sequences, personalization tokens & email A/B tests" },
          { id: "ex-e1-3", text: "CRM Config: custom/calculated properties, deal/ticket pipelines & stage gates" },
          { id: "ex-e1-4", text: "Lifecycle & Data Hygiene: Subscriber→Lead→MQL→SQL→Customer, active vs static lists & deduplication" },
          { id: "ex-e1-5", text: "Sandbox Build: Lead-to-Deal lifecycle workflow + active MQL list + 3-email nurture inside test portal" }
        ],
        resources: [
          { kind: "Video", label: "HubSpot Workflows: The Complete Guide", url: "https://www.youtube.com/watch?v=JuE9HWY8gTg" },
          { kind: "Video", label: "Create Your First HubSpot Workflow (Beginner Guide)", url: "https://www.youtube.com/watch?v=dKSO4DTuYeY" },
          { kind: "Course", label: "HubSpot Academy — Marketing Hub & Sales Hub Software", url: "https://academy.hubspot.com" }
        ]
      },
      {
        id: "extra-e2-reporting",
        track: "extra",
        trackLabel: "Extra · Reporting & Analytics",
        days: "Optional Module E2",
        title: "HubSpot Custom Reports, Funnel Attribution & Executive Dashboards",
        summary: "Configure single/cross-object reports and conversion dashboards managers rely on weekly.",
        subtopics: [
          { id: "ex-e2-1", text: "Build single-object & cross-object reports (Contacts ↔ Deals ↔ Campaigns)" },
          { id: "ex-e2-2", text: "Configure funnel conversion reports, landing page & email performance metrics" },
          { id: "ex-e2-3", text: "Build a 4-panel dashboard: Leads by Source, MQL→SQL Funnel, Pipeline Velocity & LP Conversion" }
        ],
        resources: [
          { kind: "Course", label: "HubSpot Academy — HubSpot Reporting Lessons", url: "https://academy.hubspot.com" },
          { kind: "Docs", label: "HubSpot Knowledge Base — Create Custom Reports", url: "https://knowledge.hubspot.com/reports/create-custom-reports" }
        ]
      },
      {
        id: "extra-e3-make-zapier",
        track: "extra",
        trackLabel: "Extra · Make & Zapier",
        days: "Optional Module E3",
        title: "Zapier, Make & No-Code / Webhook HubSpot Automations",
        summary: "Design reliable multi-step scenarios with routers, filters, error handling & contact upserts.",
        subtopics: [
          { id: "ex-e3-1", text: "Complete Make Academy Foundation/Basics tracks + test free-tier Make webhook module" },
          { id: "ex-e3-2", text: "Master routers, filters, formatters, lookup-before-create deduplication & error handlers" },
          { id: "ex-e3-3", text: "Know when to pick Make/Zapier vs native HubSpot workflows vs custom Private Apps" },
          { id: "ex-e3-4", text: "Deliverable: Working Webhook → Filter/Format → Upsert HubSpot Contact & Deal → Alert flow" }
        ],
        resources: [
          { kind: "Video", label: "Make.com Automation Tutorial for Beginners (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JSA2oezQWOU" },
          { kind: "Video", label: "Zapier AI Tutorial for Beginners (Kevin Stratvert)", url: "https://www.youtube.com/watch?v=JtdUgJGI_Oo" },
          { kind: "Course", label: "Make Academy (Free Foundation Courses)", url: "https://academy.make.com" },
          { kind: "Docs", label: "Zapier Learn (Free Guides)", url: "https://zapier.com/learn" }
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

        const textBlob = [
          topic.title,
          topic.summary,
          topic.days,
          ...topic.subtopics.map((s) => s.text),
          ...topic.resources.map((r) => r.label)
        ]
          .join(" ")
          .toLowerCase();

        const queryMatch = !q || textBlob.includes(q);
        const showTopic = trackMatch && statusMatch && queryMatch;

        const doneSubs = topic.subtopics.filter((s) => !!state.subs[s.id]).length;
        const badgeClass =
          topic.track === "track-a"
            ? "badge--track-a"
            : topic.track === "track-b"
              ? "badge--track-b"
              : "badge--extra";

        const subHtml = topic.subtopics
          .map((sub) => {
            const subChecked = !!state.subs[sub.id];
            return `
              <li class="subtopic-item ${subChecked ? "is-completed" : ""}" data-sub-item="${sub.id}">
                <label class="subtopic-label">
                  <input
                    type="checkbox"
                    class="custom-check custom-check--sub"
                    data-sub-id="${sub.id}"
                    ${subChecked ? "checked" : ""}
                  />
                  <span class="subtopic-text">${escapeHtml(sub.text)}</span>
                </label>
              </li>
            `;
          })
          .join("");

        const resHtml = topic.resources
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
              <span class="sub-progress-pill" data-sub-count="${topic.id}">${doneSubs} / ${topic.subtopics.length} covered</span>
            </div>

            <ul class="subtopics-list" aria-label="What to cover in ${escapeHtml(topic.title)}">
              ${subHtml}
            </ul>

            <div class="resources-box">
              <span class="resources-label">STUDY LINKS //</span>
              ${resHtml}
            </div>

            <textarea
              class="topic-notes"
              data-note-id="${topic.id}"
              placeholder="Optional notes, GitHub links, or key takeaways for this topic..."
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
      const textBlob = [
        topic.title,
        topic.summary,
        topic.days,
        ...topic.subtopics.map((s) => s.text),
        ...topic.resources.map((r) => r.label)
      ]
        .join(" ")
        .toLowerCase();
      return trackMatch && statusMatch && (!q || textBlob.includes(q));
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

  // Update per-week and per-topic counters live without re-rendering scroll position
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
        sp.textContent = `${doneS} / ${topic.subtopics.length} covered`;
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
