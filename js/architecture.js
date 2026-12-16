/**
 * Interactive Full-Spectrum Engineering Lab
 * Frontend/SPA Architecture · Flicker-Free CRO · CMS & MarTech · AI & Full-Stack APIs
 */

const SVG_DEFS = `<defs>
  <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--text-dim)" />
  </marker>
  <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
  </marker>
  <marker id="arrow-mint" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--mint)" />
  </marker>
</defs>`;

function svgBox(x, y, w, h, tag, title, sub, tone = "neutral") {
  const stroke =
    tone === "accent"
      ? "var(--accent)"
      : tone === "mint"
        ? "var(--mint)"
        : "var(--border-strong)";
  const fill =
    tone === "accent"
      ? "var(--accent-soft)"
      : tone === "mint"
        ? "var(--mint-soft)"
        : "var(--surface-pill)";
  const tagColor =
    tone === "accent"
      ? "var(--accent)"
      : tone === "mint"
        ? "var(--mint)"
        : "var(--text-dim)";

  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.2" />
      <text x="${x + 12}" y="${y + 20}" fill="${tagColor}" font-family="var(--font-mono)" font-size="9" font-weight="600" letter-spacing="0.8">${tag}</text>
      <text x="${x + 12}" y="${y + 39}" fill="var(--text)" font-family="var(--font-display)" font-size="13" font-weight="700">${title}</text>
      <text x="${x + 12}" y="${y + 56}" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="10.5">${sub}</text>
    </g>
  `;
}

const STAGES = {
  frontend: {
    file: "BLUEPRINT // FRONTEND & SPA FLOW",
    badge: "TypeScript + Web Perf",
    title: "Resilient Frontend Systems, SPAs & Motion Engineering",
    desc: "Over 10 years of web engineering, I've built interactive SPAs, custom UI architectures, and high-frame-rate web experiences in modular TypeScript, JavaScript (ES6+), Angular, and CSS3/SCSS—prioritizing zero layout shift and Core Web Vitals.",
    bullets: [
      "Modular TypeScript / ES6+ architecture with strict DOM isolation &amp; clean state flow",
      "60fps animations via GPU-composited transforms, IntersectionObserver &amp; WebGL/Canvas",
      "Cross-browser compatibility and pixel-accurate responsive grids down to 320px",
    ],
    visual: `<svg class="arch-diagram-svg" viewBox="0 0 540 230" role="img" aria-label="Frontend and SPA architecture flow diagram">
      ${SVG_DEFS}
      <text x="12" y="18" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="1">DESIGN → MODULAR ARCHITECTURE → VERIFIED WEB PERFORMANCE</text>
      ${svgBox(12, 34, 152, 70, "01 · INPUT", "Figma / XD Specs", "Responsive 320px-4K", "neutral")}
      ${svgBox(12, 126, 152, 70, "02 · CORE STACK", "TypeScript / Angular", "ES6+ · SCSS · State", "neutral")}
      <line x1="164" y1="69" x2="196" y2="104" stroke="var(--text-dim)" stroke-width="1.4" marker-end="url(#arrow-muted)" />
      <line x1="164" y1="161" x2="196" y2="124" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-accent)" />
      ${svgBox(200, 68, 154, 92, "03 · RUNTIME ENGINE", "Scoped DOM & CSS", "60fps GPU Transforms", "accent")}
      <line x1="277" y1="160" x2="277" y2="188" stroke="var(--text-dim)" stroke-width="1.2" stroke-dasharray="3 3" />
      <rect x="178" y="188" width="200" height="28" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" />
      <text x="277" y="206" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">IntersectionObserver · 0 Reflow</text>
      <line x1="354" y1="96" x2="386" y2="69" stroke="var(--mint)" stroke-width="1.5" marker-end="url(#arrow-mint)" />
      <line x1="354" y1="132" x2="386" y2="161" stroke="var(--mint)" stroke-width="1.5" marker-end="url(#arrow-mint)" />
      ${svgBox(390, 34, 138, 70, "04 · VITALS", "0 CLS · Fast TTI", "Lighthouse Tuned", "mint")}
      ${svgBox(390, 126, 138, 70, "05 · DEVICE QA", "Cross-Browser UI", "DevTools Verified", "mint")}
    </svg>`,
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
    file: "BLUEPRINT // ANTI-FLICKER CRO ENGINE",
    badge: "VWO · Kameleoon · Intellimize",
    title: "Flicker-Free A/B & Multivariate Testing Across Any Stack",
    desc: "At Spiralyze, I engineered production A/B and multivariate experiments across client SPAs, HubSpot, Marketo, Instapage, WordPress, Shopify, and Webflow—using VWO, Kameleoon, Intellimize, and Varify.io to support Spiralyze's 30%+ lift benchmark (up to 125% in published case studies).",
    bullets: [
      "Deterministic DOM readiness via scoped <code>MutationObserver</code> across dynamic SPAs",
      "SPA route-change hooks (<code>pushState</code> / <code>popstate</code>) with idempotent guards",
      "Anti-flicker CSS pre-hiding &amp; zero CLS layout preservation across all viewports",
    ],
    visual: `<svg class="arch-diagram-svg" viewBox="0 0 540 230" role="img" aria-label="Anti-flicker A/B experimentation split architecture">
      ${SVG_DEFS}
      <text x="12" y="18" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="1">ANTI-FLICKER GUARD → TRAFFIC SPLIT → VERIFIED CONVERSION LIFT</text>
      ${svgBox(12, 74, 138, 82, "STEP 01 · GATE", "Pre-Hide Lock", "Site-Tuned · Zero FOOC", "accent")}
      <line x1="150" y1="100" x2="188" y2="70" stroke="var(--text-dim)" stroke-width="1.4" marker-end="url(#arrow-muted)" />
      <line x1="150" y1="128" x2="188" y2="158" stroke="var(--mint)" stroke-width="1.7" marker-end="url(#arrow-mint)" />
      ${svgBox(192, 34, 160, 68, "CONTROL (50%)", "Original Page", "Baseline Funnel", "neutral")}
      ${svgBox(192, 126, 160, 68, "VARIANT B (50%)", "Scoped CRO Build", "VWO · Kameleoon · Varify", "mint")}
      <line x1="352" y1="68" x2="388" y2="96" stroke="var(--text-dim)" stroke-width="1.3" marker-end="url(#arrow-muted)" />
      <line x1="352" y1="160" x2="388" y2="132" stroke="var(--mint)" stroke-width="1.7" marker-end="url(#arrow-mint)" />
      ${svgBox(392, 74, 136, 82, "OUTCOME", "30%-125% Lift", "Cross-Browser QA'd", "mint")}
      <rect x="192" y="202" width="160" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" />
      <text x="272" y="216" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9">SPA Observer + Route Sync</text>
    </svg>`,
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
        desc: "Minimal flicker (client-site dependent) and automatic SPA route sync across VWO, Kameleoon, Intellimize, and Varify.io.",
        fields: [
          { k: "Visual Paint", v: "Pre-Paint Anti-Flicker Lock" },
          { k: "SPA Routes", v: "History + Observer Sync" },
          { k: "Safety", v: "Idempotent Attribute Guard" },
          { k: "Outcome", v: "30%+ Benchmark (Up to 125%)" },
        ],
        flicker: "Minimal Anti-Flicker",
        editor: "4+ CRO Platforms",
        lift: "+30% to +125%",
      },
    },
  },

  martech: {
    file: "BLUEPRINT // MULTI-CMS ROLLOUTS",
    badge: "HubSpot · Marketo · Instapage · WP",
    title: "Production CMS Rollouts: HubSpot, Marketo, Instapage & SPAs",
    desc: "Once a design or experiment wins, I hardcode it permanently into clients' production stacks—building custom HubSpot CMS modules (HubL, HubDB, HubSpot CLI), modular Marketo & Instapage landing pages, WordPress themes, and Shopify storefronts.",
    bullets: [
      "HubSpot CMS custom modules (<code>fields.json</code> + HubL), <code>HubDB</code> tables &amp; CLI",
      "Responsive, modular Marketo (<code>mktoText</code>, <code>mktoImg</code>, <code>mktoForm</code>) &amp; Instapage landing pages",
      "Custom WordPress PHP templates, Shopify themes, and React/Angular SPA parity",
    ],
    visual: `<svg class="arch-diagram-svg" viewBox="0 0 540 230" role="img" aria-label="Production CMS rollout pipeline across HubSpot, Marketo, Instapage, and WordPress">
      ${SVG_DEFS}
      <text x="12" y="18" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="1">WINNING TEST → NATIVE CMS IMPLEMENTATION → EDITOR CONTROL</text>
      ${svgBox(12, 74, 134, 82, "VALIDATED", "CRO Winner", "Hardcoded in Prod", "accent")}
      <line x1="146" y1="98" x2="184" y2="54" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arrow-accent)" />
      <line x1="146" y1="115" x2="184" y2="115" stroke="var(--text-dim)" stroke-width="1.4" marker-end="url(#arrow-muted)" />
      <line x1="146" y1="132" x2="184" y2="176" stroke="var(--text-dim)" stroke-width="1.4" marker-end="url(#arrow-muted)" />
      <g>
        <rect x="188" y="32" width="176" height="46" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2" />
        <text x="200" y="51" fill="var(--text)" font-family="var(--font-display)" font-size="12.5" font-weight="700">HubSpot CMS</text>
        <text x="200" y="67" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">HubL · HubDB · Custom Modules</text>
      </g>
      <g>
        <rect x="188" y="92" width="176" height="46" rx="9" fill="var(--surface-pill)" stroke="var(--border-strong)" stroke-width="1.2" />
        <text x="200" y="111" fill="var(--text)" font-family="var(--font-display)" font-size="12.5" font-weight="700">Marketo &amp; Instapage</text>
        <text x="200" y="127" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">Responsive Modular Templates</text>
      </g>
      <g>
        <rect x="188" y="152" width="176" height="46" rx="9" fill="var(--surface-pill)" stroke="var(--border-strong)" stroke-width="1.2" />
        <text x="200" y="171" fill="var(--text)" font-family="var(--font-display)" font-size="12.5" font-weight="700">WordPress · Shopify · SPA</text>
        <text x="200" y="187" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">Native PHP / Liquid / JS</text>
      </g>
      <line x1="364" y1="55" x2="394" y2="96" stroke="var(--mint)" stroke-width="1.4" marker-end="url(#arrow-mint)" />
      <line x1="364" y1="115" x2="394" y2="115" stroke="var(--mint)" stroke-width="1.4" marker-end="url(#arrow-mint)" />
      <line x1="364" y1="175" x2="394" y2="134" stroke="var(--mint)" stroke-width="1.4" marker-end="url(#arrow-mint)" />
      ${svgBox(398, 74, 130, 82, "PRODUCTION", "0ms Paint", "Full Editor Access", "mint")}
    </svg>`,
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
        title: "Editor-Friendly Modules in HubSpot, Marketo, Instapage & WP",
        desc: "Winning layouts live natively inside the client's CMS, landing page builder, or SPA with full editorial controls, dynamic data, and zero script overhead.",
        fields: [
          { k: "Delivery", v: "Native SSR / Theme Code" },
          { k: "Editor Access", v: "100% Native CMS Fields" },
          { k: "Cross-Platform", v: "HubSpot · Marketo · Instapage · WP" },
          { k: "Page Speed", v: "0ms Native Paint" },
        ],
        flicker: "0ms Native Render",
        editor: "Full CMS Control",
        lift: "Permanent Revenue Lift",
      },
    },
  },

  ai: {
    file: "BLUEPRINT // AI WORKFLOWS & FULL-STACK",
    badge: "Antigravity · Cursor · Claude",
    title: "AI-Assisted Workflows & Full-Stack Backend Integrations",
    desc: "Beyond frontend and MarTech, I use Antigravity, Cursor, Claude, and GitHub Copilot with custom AI agent skills modeled on 5 years of production patterns—backed by Node.js, PHP/Laravel, LoopBack.io, and REST APIs.",
    bullets: [
      "Custom AI agent skills &amp; workflows (Antigravity, Cursor, Claude, Copilot) for clean UI &amp; test scaffolding",
      "RESTful APIs, JSON integrations, auth flows &amp; database-backed apps (Laravel / Node.js)",
      "Full lifecycle ownership from architecture and cross-browser QA through VPS / cloud deployment",
    ],
    visual: `<svg class="arch-diagram-svg" viewBox="0 0 540 230" role="img" aria-label="AI workflows and full-stack delivery pipeline diagram">
      ${SVG_DEFS}
      <text x="12" y="18" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="1">AI AGENT WORKFLOWS → QUALITY GATES → FULL-STACK RELEASE</text>
      ${svgBox(12, 34, 152, 70, "AI TOOLING", "Custom Workflows", "Antigravity · Cursor", "accent")}
      ${svgBox(12, 126, 152, 70, "AGENT SKILLS", "5-Yr Patterns", "Claude · Copilot", "accent")}
      <line x1="164" y1="69" x2="196" y2="104" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arrow-accent)" />
      <line x1="164" y1="161" x2="196" y2="124" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arrow-accent)" />
      ${svgBox(200, 68, 154, 92, "QUALITY GATES", "Review &amp; QA", "DOM Isolation + A11y", "neutral")}
      <line x1="354" y1="96" x2="386" y2="69" stroke="var(--mint)" stroke-width="1.5" marker-end="url(#arrow-mint)" />
      <line x1="354" y1="132" x2="386" y2="161" stroke="var(--mint)" stroke-width="1.5" marker-end="url(#arrow-mint)" />
      ${svgBox(390, 34, 138, 70, "FRONTEND &amp; CRO", "Pixel-Clean UI", "Fast Build Velocity", "mint")}
      ${svgBox(390, 126, 138, 70, "BACKEND &amp; APIS", "Laravel / Node.js", "REST · JSON · VPS", "mint")}
    </svg>`,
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
  const visualEl = document.getElementById("arch-visual");
  const previewEl = document.getElementById("preview-canvas");

  const metricFlicker = document.getElementById("metric-flicker");
  const metricEditor = document.getElementById("metric-editor");
  const metricLift = document.getElementById("metric-lift");

  if (!fileEl || !previewEl || !visualEl) return;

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
    visualEl.innerHTML = stage.visual;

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

  const tabList = Array.from(tabs);

  function activateTab(tab, moveFocus = false) {
    activeStage = tab.dataset.stage;
    tabList.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
    });
    if (stagePanel && tab.id) {
      stagePanel.setAttribute("aria-labelledby", tab.id);
    }
    render();
    if (moveFocus) tab.focus();
  }

  tabList.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (e) => {
      let nextIndex = -1;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % tabList.length;
      else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabList.length) % tabList.length;
      else if (e.key === "Home") nextIndex = 0;
      else if (e.key === "End") nextIndex = tabList.length - 1;

      if (nextIndex !== -1) {
        e.preventDefault();
        activateTab(tabList[nextIndex], true);
      }
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.mode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.labView;
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (stagePanel) stagePanel.setAttribute("data-active-view", view);
    });
  });

  render();
}
