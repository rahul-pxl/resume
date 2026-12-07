/**
 * Interactive Full-Spectrum Engineering Lab
 * Frontend/SPA Architecture · Flicker-Free CRO · CMS & MarTech · AI & Full-Stack APIs
 */

const STAGES = {
  frontend: {
    file: "src/core/viewport-observer.ts",
    badge: "TypeScript + Web Perf",
    title: "Resilient Frontend Systems, SPAs & Motion Engineering",
    desc: "Over 10 years of web engineering, I've built interactive SPAs, custom UI architectures, and high-frame-rate web experiences in modular TypeScript, JavaScript (ES6+), Angular, and CSS3/SCSS—prioritizing zero layout shift and Core Web Vitals.",
    bullets: [
      "Modular TypeScript / ES6+ architecture with strict DOM isolation &amp; clean state flow",
      "60fps animations via GPU-composited transforms, IntersectionObserver &amp; WebGL/Canvas",
      "Cross-browser compatibility and pixel-accurate responsive grids down to 320px",
    ],
    code: `// Composable Viewport & State Controller (TypeScript)
export function createRevealObserver(
  selector: string,
  onEnter: (el: HTMLElement) => void
): IntersectionObserver {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        onEnter(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
  );

  document.querySelectorAll<HTMLElement>(selector).forEach((el) => observer.observe(el));
  return observer;
}`,
    preview: {
      control: {
        badge: "BEFORE · MONOLITHIC UI SCRIPTS",
        title: "Scroll Listeners, Layout Thrashing & Fragile Selectors",
        desc: "Tightly coupled jQuery/DOM scripts polling on every scroll tick, triggering forced reflows and inconsistent mobile rendering.",
        fields: [
          { k: "Frame Budget", v: "Main-thread layout thrash" },
          { k: "Code Structure", v: "Global script collisions" },
          { k: "Responsiveness", v: "Breakpoint regressions" },
          { k: "Maintainability", v: "Hard to test or reuse" },
        ],
        flicker: "Forced Reflows",
        editor: "Global Scope",
        lift: "Degraded CWV",
      },
      winner: {
        badge: "AFTER · COMPOSABLE TYPESCRIPT ARCHITECTURE",
        title: "GPU-Composited Motion, Clean Modules & 100 Lighthouse Perf",
        desc: "Event-driven observers, scoped CSS architecture, and modular TypeScript components built for speed and long-term scale.",
        fields: [
          { k: "Frame Budget", v: "60fps GPU-composited" },
          { k: "Code Structure", v: "Typed modular ES6+/TS" },
          { k: "Responsiveness", v: "Fluid Grid + Container QA" },
          { k: "Maintainability", v: "Zero global leaks" },
        ],
        flicker: "0 CLS / Smooth 60fps",
        editor: "Typed & Modular",
        lift: "Fast Time-to-Interactive",
      },
    },
  },

  cro: {
    file: "src/experiments/spa-flicker-guard.ts",
    badge: "VWO · Kameleoon · Intellimize",
    title: "Flicker-Free A/B & Multivariate Testing Across Any Stack",
    desc: "At Spiralyze, I engineered hundreds of production A/B and multivariate experiments across React/Next.js SPAs, Webflow, WordPress, Shopify, and HubSpot—using VWO, Kameleoon, Intellimize, and Varify.io to support 50%–200% client lifts.",
    bullets: [
      "Deterministic DOM readiness via scoped <code>MutationObserver</code> across dynamic SPAs",
      "SPA route-change hooks (<code>pushState</code> / <code>popstate</code>) with idempotent guards",
      "Anti-flicker CSS pre-hiding &amp; zero CLS layout preservation across all viewports",
    ],
    code: `// Idempotent Cross-Stack Experiment Runner (TypeScript)
export function mountExperiment(id: string, applyVariant: () => void): void {
  const RUN_ATTR = \`data-exp-\${id}\`;

  const tryMount = () => {
    const target = document.querySelector<HTMLElement>("[data-hero-root]");
    if (!target || target.hasAttribute(RUN_ATTR)) return;
    target.setAttribute(RUN_ATTR, "active");
    applyVariant();
  };

  const observer = new MutationObserver(tryMount);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("popstate", tryMount);
  tryMount();
}`,
    preview: {
      control: {
        badge: "BEFORE · NAIVE SETTIMEOUT SCRIPT",
        title: "Flash of Original Content & Broken SPA Navigation",
        desc: "Polling timers fire after first paint or fail silently when users navigate between client-side routes.",
        fields: [
          { k: "Visual Paint", v: "Visible FOOC jump" },
          { k: "SPA Routes", v: "Breaks on route change" },
          { k: "Safety", v: "Duplicate node injection" },
          { k: "QA Burden", v: "Flaky across browsers" },
        ],
        flicker: "Visible FOOC Jump",
        editor: "Fragile Selectors",
        lift: "Noisy Test Data",
      },
      winner: {
        badge: "AFTER · DETERMINISTIC ANTI-FLICKER ENGINE",
        title: "Idempotent Observer + Pre-Paint Style Guard",
        desc: "Minimal 5–10 ms flicker (tool-dependent) and automatic SPA route sync across VWO, Kameleoon, Intellimize, and Varify.io.",
        fields: [
          { k: "Visual Paint", v: "5–10 ms Pre-Paint Lock" },
          { k: "SPA Routes", v: "History + Observer Sync" },
          { k: "Safety", v: "Idempotent Attribute Guard" },
          { k: "Outcome", v: "50%–200% Client Lifts" },
        ],
        flicker: "5–10 ms Anti-Flicker",
        editor: "4+ CRO Platforms",
        lift: "+50% to +200%",
      },
    },
  },

  martech: {
    file: "cms-rollouts/hubspot-marketo-wp.module",
    badge: "HubSpot · Marketo · WP · Shopify",
    title: "Production CMS Rollouts: HubSpot, Marketo, WordPress & SPAs",
    desc: "Once a design or experiment wins, I hardcode it permanently into clients' production stacks—building custom HubSpot CMS modules (HubL, HubDB, HubSpot CLI), modular Marketo landing pages, WordPress themes, and Shopify storefronts.",
    bullets: [
      "HubSpot CMS custom modules (<code>fields.json</code> + HubL), <code>HubDB</code> tables &amp; CLI",
      "Responsive, modular Marketo templates (<code>mktoText</code>, <code>mktoImg</code>, <code>mktoForm</code>)",
      "Custom WordPress PHP templates, Shopify themes, and React/Angular SPA parity",
    ],
    code: `{# Production HubL Module (HubSpot) / Modular CMS Pattern #}
{% set proof_rows = hubdb_table_rows(module.hubdb_table_id, "orderBy=priority") %}
<section class="winner-banner" data-module-id="{{ name }}">
  <div class="winner-banner__copy">
    <h1>{{ module.headline }}</h1>
    <ul>{% for item in module.bullets %}<li>{{ item.text }}</li>{% endfor %}</ul>
  </div>
  {% form "lead" form_to_use="{{ module.form.form_id }}", response_type="inline" %}
</section>`,
    preview: {
      control: {
        badge: "BEFORE · TEMPORARY TESTING-TOOL OVERRIDE",
        title: "Winning UI Trapped in External Testing Scripts",
        desc: "Leaving winning variations inside testing tools adds script weight and blocks marketing teams from editing content natively.",
        fields: [
          { k: "Delivery", v: "Client-side JS override" },
          { k: "Editor Access", v: "Locked in test tool" },
          { k: "Cross-Platform", v: "Inconsistent across CMS" },
          { k: "Page Speed", v: "Extra runtime overhead" },
        ],
        flicker: "Script Dependency",
        editor: "Developer Required",
        lift: "Temporary Patch",
      },
      winner: {
        badge: "AFTER · NATIVE MULTI-CMS PRODUCTION ROLLOUT",
        title: "Editor-Friendly Modules in HubSpot, Marketo, WP & SPAs",
        desc: "Winning layouts live natively inside the client's CMS or SPA with full editorial controls, dynamic data, and zero script overhead.",
        fields: [
          { k: "Delivery", v: "Native SSR / Theme Code" },
          { k: "Editor Access", v: "100% Native CMS Fields" },
          { k: "Cross-Platform", v: "HubSpot · Marketo · WP · SPA" },
          { k: "Page Speed", v: "0ms Native Paint" },
        ],
        flicker: "0ms Native Render",
        editor: "Full CMS Control",
        lift: "Permanent Revenue Lift",
      },
    },
  },

  ai: {
    file: "api/services/ai-workflow-and-rest.ts",
    badge: "AI Skills + Node.js + Laravel",
    title: "AI-Assisted Workflows & Full-Stack Backend Integrations",
    desc: "Beyond frontend and MarTech, I bring a full-stack foundation in Node.js, PHP/Laravel, LoopBack.io, and REST APIs—plus custom AI agent skills modeled on 5 years of production patterns to accelerate engineering velocity.",
    bullets: [
      "Custom AI agent skills that scaffold standardized, flicker-free UI &amp; test architecture",
      "RESTful APIs, JSON integrations, auth flows &amp; database-backed apps (Laravel / Node.js)",
      "Full lifecycle ownership from architecture and UI through VPS / cloud deployment",
    ],
    code: `# AI Skill + Full-Stack Delivery Pipeline
1. AI Skill Scaffolding -> Standardized CSS isolation, SPA observers & a11y checks
2. Frontend Layer       -> Typed TypeScript / Angular / responsive UI components
3. Backend & Data       -> Node.js / Laravel REST APIs, HubDB / SQL schemas
4. Production Deploy    -> Git CI/CD, cross-browser QA & Core Web Vitals audit`,
    preview: {
      control: {
        badge: "BEFORE · SILOED FRONTEND / MANUAL SETUP",
        title: "Repeated Boilerplate & Slow Handoffs Between Layers",
        desc: "Manual setup for every feature or test, disconnected frontend/backend assumptions, and inconsistent performance standards.",
        fields: [
          { k: "Scaffolding", v: "Manual boilerplate" },
          { k: "API Integration", v: "Brittle payload mapping" },
          { k: "Velocity", v: "Slower dev cycles" },
          { k: "Ownership", v: "Single-layer handoffs" },
        ],
        flicker: "Manual QA Cycles",
        editor: "Ad-Hoc Patterns",
        lift: "Baseline Throughput",
      },
      winner: {
        badge: "AFTER · AI-ACCELERATED FULL-STACK DELIVERY",
        title: "Standardized AI Skills + End-to-End API & UI Ownership",
        desc: "Reusable AI workflows speed up scaffolding while full-stack Node.js, Laravel, and REST API fluency eliminates cross-team bottlenecks.",
        fields: [
          { k: "Scaffolding", v: "AI-Skill Automated" },
          { k: "API Integration", v: "Clean REST / JSON Flows" },
          { k: "Velocity", v: "Rapid Reliable Delivery" },
          { k: "Ownership", v: "Full-Stack End-to-End" },
        ],
        flicker: "Zero Regression Guard",
        editor: "Full-Stack + AI",
        lift: "High Shipping Velocity",
      },
    },
  },
};

export function initArchitectureLab() {
  const tabs = document.querySelectorAll(".arch-tab");
  const modeBtns = document.querySelectorAll(".mode-switch__btn");
  const viewBtns = document.querySelectorAll(".arch-view-btn");
  const stagePanel = document.getElementById("arch-panel");

  const fileEl = document.getElementById("arch-file-name");
  const badgeEl = document.getElementById("arch-runtime-badge");
  const titleEl = document.getElementById("arch-title");
  const descEl = document.getElementById("arch-desc");
  const bulletsEl = document.getElementById("arch-bullets");
  const codeEl = document.getElementById("arch-code");
  const previewEl = document.getElementById("preview-canvas");

  const metricFlicker = document.getElementById("metric-flicker");
  const metricEditor = document.getElementById("metric-editor");
  const metricLift = document.getElementById("metric-lift");

  if (!fileEl || !previewEl) return;

  let activeStage = "frontend";
  let activeMode = "winner";

  function render() {
    const stage = STAGES[activeStage] || STAGES.frontend;
    const modeData = stage.preview[activeMode];

    fileEl.textContent = stage.file;
    badgeEl.textContent = stage.badge;
    titleEl.textContent = stage.title;
    descEl.textContent = stage.desc;
    bulletsEl.innerHTML = stage.bullets.map((b) => `<li>${b}</li>`).join("");
    codeEl.textContent = stage.code;

    const badgeClass =
      activeMode === "winner" ? "mock-ui__badge--winner" : "mock-ui__badge--control";

    previewEl.innerHTML = `
      <div class="mock-ui">
        <span class="mock-ui__badge ${badgeClass}">${modeData.badge}</span>
        <h4>${modeData.title}</h4>
        <p>${modeData.desc}</p>
        <div class="mock-ui__grid">
          ${modeData.fields
            .map(
              (f) => `
            <div class="mock-field">
              <span>${f.k}</span>
              <strong>${f.v}</strong>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    metricFlicker.textContent = modeData.flicker;
    metricFlicker.className = activeMode === "winner" ? "text-mint" : "";
    metricEditor.textContent = modeData.editor;
    metricLift.textContent = modeData.lift;
    metricLift.className = activeMode === "winner" ? "text-accent" : "";
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeStage = tab.dataset.stage;
      tabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("is-active", selected);
        t.setAttribute("aria-selected", String(selected));
      });
      render();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.mode;
      modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.labView;
      viewBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (stagePanel) stagePanel.setAttribute("data-active-view", view);
    });
  });

  render();
}
