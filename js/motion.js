/**
 * Kinetic Motion Engine
 * - Magnetic custom cursor with contextual labels
 * - Magnetic pull buttons
 * - Spotlight radial mouse tracking + subtle 3D card tilt
 * - Scroll progress bar + timeline spine scrub + active nav highlighting
 * - IntersectionObserver reveal choreography
 */

const CASE_STUDIES = {
  "cro-engine": {
    kicker: "SPIRALYZE · MULTI-PLATFORM EXPERIMENTATION",
    title: "Flicker-Free Multi-Platform CRO Engineering",
    summary:
      "Engineered production A/B and multivariate experiments across VWO, Kameleoon, Intellimize, and Varify.io on React/Angular SPAs, WordPress, Shopify, and HubSpot sites—supporting Spiralyze's 30%+ conversion lift benchmark (and 20%-125% individual case-study lifts).",
    challenge:
      "Modern B2B SaaS marketing sites run on dynamic SPAs, hydration frameworks, and strict CSPs where naive DOM scripts cause FOOC (flash of original content) or break event handlers.",
    execution: [
      "Used MutationObserver and History API route listeners to keep experiments resilient across SPA route changes.",
      "Applied anti-flicker pre-hide gates and synchronous style injection for minimal layout flicker across dynamic client sites.",
      "Structured modular ES6+/TypeScript experiment bundles isolated from host site regressions.",
      "Verified cross-browser parity, Core Web Vitals, and responsive breakpoints prior to launch.",
    ],
    tags: ["TypeScript", "VWO", "Kameleoon", "Intellimize", "Varify.io", "DOM APIs"],
  },
  "crewledger": {
    kicker: "MADE WITH AI · PRE-LAUNCH · PRIVATE SOURCE",
    title: "CrewLedger (Mistri Khata) — Contractor Operations & Financial Ledger",
    summary:
      "AI-architected proprietary full-stack platform (internally branded Mistri Khata) currently in pre-launch development for carpentry contractors to track daily site attendance, material logs, cash/UPI flows, and CA/GST compliance exports.",
    challenge:
      "On-site contractors need one-handed mobile speed, offline resilience on low-connectivity sites, strict multi-tenant data isolation, and accurate CA/ITR & GST reporting.",
    execution: [
      "Architected with Next.js 16 (App Router + Turbopack), React 19, TypeScript (strict mode), and Tailwind CSS.",
      "Implemented multi-tenant RBAC with signed JWT HTTP-only cookies (jose), bcryptjs hashing, Zod validation, and Prisma / PostgreSQL schema.",
      "Built offline-first PWA support (Service Worker + localStorage queue), Capacitor Android wrapper, SheetJS multi-sheet Excel exports, and jsPDF receipts.",
      "Added automated Node calculation and E2E API/RBAC verification scripts alongside Docker deployment configs.",
    ],
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "PWA / Android", "Private Source"],
  },
  "ledgerpulse": {
    kicker: "MADE WITH AI · PRE-LAUNCH · PRIVATE SOURCE",
    title: "LedgerPulse (RD Mitra) — Field Collection & Daily Deposit Tracker",
    summary:
      "AI-architected proprietary mobile-first web platform (internally branded RD Mitra) currently in pre-launch development for collection agents to manage assigned shops, record daily deposits with GPS verification, and reconcile ledgers.",
    challenge:
      "Field collection agents operate on mobile devices in real time and require validated deposit logging, strict schema integrity between client and server, and audit-ready history.",
    execution: [
      "Built React 18 + TypeScript (Vite) frontend with Wouter routing, TanStack React Query, Radix/shadcn UI, and React Hook Form + Zod.",
      "Engineered Express.js + TypeScript REST APIs backed by PostgreSQL and Drizzle ORM with shared client/server Zod schemas.",
      "Configured Docker Compose workflows with automatic Drizzle database migrations and shop seed scripts.",
    ],
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "Docker", "Private Source"],
  },
  "getpayslip": {
    kicker: "HAND-MADE · PRIVATE SOURCE · 4 YRS IN PRODUCTION",
    title: "GetPayslip — Automated Salary Statement Platform",
    summary:
      "Hand-crafted proprietary Web and Android application built to simplify accessing and viewing employee salary statements—running in production for 4 years before being integrated into the client's main portal.",
    challenge:
      "Employees struggled to access monthly salary slips cleanly across mobile and desktop, while administrators needed reliable bulk ingestion from the existing client portal.",
    execution: [
      "Engineered a Laravel + MySQL backend with paired Web and Android applications for instant employee salary statement lookup.",
      "Built bulk automation to fetch salary slips directly from the client-provided portal, paired with a fallback Excel upload pipeline.",
      "Operated reliably for 4 years in a live multi-employee workflow until the client absorbed the capability into its primary portal.",
    ],
    tags: ["Laravel", "MySQL", "Web + Android", "Bulk Automation", "Private Source"],
  },
  "dairy-management": {
    kicker: "HAND-MADE · PRIVATE SOURCE · DOOR-TO-DOOR DAIRY",
    title: "Dairy Management — Financial & Delivery Verification System",
    summary:
      "Hand-crafted proprietary full-stack dairy operations platform built for Rajlaxmi Dairy—managing door-to-door milk delivery finances, customer billing, and field delivery verification across Web and Android.",
    challenge:
      "Door-to-door milk businesses lose revenue when daily deliveries, customer balances, and field agent drop-offs aren't verified in real time.",
    execution: [
      "Built on Laravel and MySQL powering Web administration dashboards and Android mobile apps.",
      "Created a dedicated Delivery Boy Android app equipped with a scanner to verify deliveries against printed scanner cards issued to customers at initial booking.",
      "Managed complete financial ledgers, customer billing cycles, and delivery completion audit trails.",
    ],
    tags: ["Laravel", "MySQL", "Web + Android", "Scanner Tracking", "Private Source"],
  },
  "it-source-bharat": {
    kicker: "HAND-MADE · LIVE CLIENT WEBSITE",
    title: "IT Source Bharat — Enterprise Infrastructure & Security Portal",
    summary:
      "Hand-coded responsive corporate website built for IT Source Bharat (itsourcebharat.com), showcasing CCTV surveillance, IP-PBX communication, enterprise networking, and AMC services.",
    challenge:
      "Needed a fast, clear, conversion-ready web presence organizing multiple hardware and enterprise networking service verticals for commercial and industrial buyers.",
    execution: [
      "Designed and coded responsive layouts in semantic HTML5, CSS3, and modular JavaScript.",
      "Structured service catalogs, AMC consultation pathways, and mobile-friendly contact journeys.",
      "Deployed and live at https://www.itsourcebharat.com/.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Live Production"],
  },
  "ponic-house": {
    kicker: "HAND-MADE · PRIVATE SOURCE · WORDPRESS E-COMMERCE",
    title: "Ponic House — Product Catalog & Brand Storefront",
    summary:
      "Hand-crafted WordPress website and product catalog featuring custom visual branding, structured theme configuration, and MySQL database management.",
    challenge:
      "Deliver an editable, brand-cohesive product storefront with organized media assets and reliable database backups.",
    execution: [
      "Built custom WordPress storefront templates, theme configuration, and product presentation pages.",
      "Integrated custom brand typography, logos, print/sticker media assets, and MySQL catalog persistence.",
    ],
    tags: ["WordPress", "PHP", "MySQL", "Brand UI", "Private Source"],
  },
  "saisha": {
    kicker: "HAND-MADE · PRIVATE SOURCE · CORPORATE WEB BUILD",
    title: "Saisha — Multi-Page Corporate Website",
    summary:
      "Hand-coded multi-page corporate website engineered with modular SCSS/CSS3, interactive JavaScript, and PHP server-side form processing.",
    challenge:
      "Provide a clean, fast-loading multi-page corporate presence with working inquiry and newsletter workflows without heavy CMS bloat.",
    execution: [
      "Built responsive landing, service, portfolio, and blog detail templates using HTML5, SCSS, and JavaScript.",
      "Implemented server-side PHP handlers for contact inquiries and newsletter subscriptions.",
    ],
    tags: ["HTML5", "SCSS", "JavaScript", "PHP", "Private Source"],
  },
  "ai-skills": {
    kicker: "SPIRALYZE · AI-ASSISTED WORKFLOW & AUTO-QA",
    title: "AI-Assisted Engineering & Custom Workflows",
    summary:
      "Created custom AI agent skills across Antigravity, Cursor, Claude, and GitHub Copilot to automate the end-to-end experiment lifecycle—from fetching Asana tickets and Figma specs to live Chrome DevTools testing and standard QA verification.",
    challenge:
      "Translating every Asana ticket and Figma design into CSS-isolated variant code, verifying live DOM behavior on client URLs, and running repetitive QA checklists across concurrent accounts slowed engineering turnaround.",
    execution: [
      "Built AI skills to fetch Asana tickets, read functional specs, pull and analyze Figma designs, and generate clean baseline experiment code directly from Figma.",
      "Connected Chrome DevTools to launch live client URLs in Chrome, inject generated variant code on the live site, verify visual/DOM completeness, and automatically update missing pieces.",
      "Automated our standard QA checklist against the live browser session to fix common issues automatically and output a structured issue report for any remaining edge cases.",
    ],
    tags: ["AI Agent Skills", "Asana Specs", "Figma Analysis", "Chrome DevTools", "Auto-QA", "Web Perf"],
  },
  "cms-martech": {
    kicker: "CMS & MARTECH PRODUCTION ROLLOUTS",
    title: "HubSpot CMS, Marketo, Instapage & SPA Rollouts",
    summary:
      "Converted validated UI & conversion winners into permanent, editor-friendly production builds across HubSpot CMS (HubL, HubDB, HubSpot CLI), Marketo & Instapage landing page templates, WordPress themes, and client SPAs.",
    challenge:
      "Leaving winning variations inside external testing tools adds script overhead, creates flicker risk, and prevents marketing teams from editing copy or launching new campaigns independently.",
    execution: [
      "Built native HubSpot custom modules (fields.json + HubL), dynamic HubDB tables, and custom-styled forms via HubSpot CLI.",
      "Authored responsive, modular Marketo landing pages (mktoText, mktoImg, mktoForm) and conversion-focused Instapage templates.",
      "Delivered matching production implementations in WordPress PHP themes and React/Angular single-page apps.",
    ],
    tags: ["HubSpot CMS", "HubL / HubDB", "Marketo", "Instapage", "WordPress", "Single Page Apps"],
  },
  "saas-fullstack": {
    kicker: "FULL-STACK PRODUCT & CLIENT DELIVERY",
    title: "Custom CRM, SaaS & E-Commerce Platforms",
    summary:
      "Designed, built, and deployed end-to-end CRM, SaaS, POS/ERP, and e-commerce applications across agency and consulting engagements.",
    challenge:
      "Growing businesses needed reliable, custom-tailored web applications—spanning UI architecture, REST APIs, database modeling, and production hosting—without overcomplicated infrastructure.",
    execution: [
      "Built full-stack web apps with PHP/Laravel, Angular, Node.js, and LoopBack.io.",
      "Integrated third-party REST APIs, JSON data services, and Shopify/WordPress e-commerce flows.",
      "Handled full lifecycle delivery from technical discovery and UI design to VPS deployment and maintenance.",
    ],
    tags: ["Laravel", "PHP", "Angular", "Node.js", "LoopBack.io", "REST APIs", "Shopify"],
  },
  "dom-perf": {
    kicker: "WEB PERFORMANCE · OBSERVERS · FORM INTEGRATIONS",
    title: "DOM Observers, Motion UI & Core Web Vitals",
    summary:
      "Built resilient DOM instrumentation, smooth animation architectures, HubSpot form integrations, and cross-browser debugging workflows for high-traffic B2B marketing sites and SPAs.",
    challenge:
      "Dynamic hydration frameworks, third-party scripts, and unoptimized animations often cause layout shifts, broken form listeners, and sluggish Interaction to Next Paint (INP).",
    execution: [
      "Engineered scoped MutationObservers and SPA History API hooks to reliably attach UI and tracking logic without polling overhead.",
      "Implemented GPU-composited CSS animations and animation libraries tuned for responsiveness and minimal layout shift.",
      "Delivered custom HubSpot Form Integrations, cross-browser compatibility QA, and technical SEO structure.",
    ],
    tags: ["MutationObservers", "CSS Animation", "Web Performance", "HubSpot Forms", "Debugging", "Technical SEO"],
  },
  "web-android-db": {
    kicker: "WEB + ANDROID · DATABASES · CLOUD DEPLOYMENT",
    title: "Web + Android Systems, Databases & Cloud Hosting",
    summary:
      "Architected and deployed full-stack web and Android applications supported by relational and NoSQL databases, bulk portal automation, and production cloud/VPS infrastructure.",
    challenge:
      "Operational platforms—from a 4-year salary statement platform to door-to-door dairy delivery tracking—require reliable data integrity, multi-device sync, and zero-drama hosting.",
    execution: [
      "Modeled production schemas across PostgreSQL, MySQL, MariaDB, and MongoDB using Prisma, Drizzle ORM, and Laravel Eloquent.",
      "Paired Laravel/Node.js REST APIs with Android mobile apps (including barcode/QR delivery scanning and Capacitor PWA builds).",
      "Managed end-to-end hosting, CI/Docker builds, and production deployments across Vercel and Linux VPS environments.",
    ],
    tags: ["PostgreSQL", "MySQL / MariaDB", "MongoDB", "Web + Android", "Vercel", "VPS / Docker"],
  },
};

export function initMotion({ showToast } = {}) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  initRevealObserver();
  initScrollChoreography();
  initSpotlightAndTilt(finePointer && !prefersReduced);
  initWorkFilters();
  initPortfolioFilters();
  initStackLens();
  initCaseModal();

  if (finePointer && !prefersReduced) {
    initCustomCursor();
    initMagneticElements();
  }

  // Copy email buttons
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "rahul.dahake9@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (showToast) showToast(`Copied ${email} to clipboard`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

const motionFollowers = [];
let motionLoopOn = false;

function requestMotion() {
  if (motionLoopOn) return;
  motionLoopOn = true;
  requestAnimationFrame(stepMotion);
}

function stepMotion() {
  let moving = false;
  for (const follow of motionFollowers) {
    if (follow()) moving = true;
  }
  if (moving) {
    requestAnimationFrame(stepMotion);
  } else {
    motionLoopOn = false;
  }
}

function initCustomCursor() {
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");
  if (!cursor || !dot || !ring || !label) return;

  document.body.classList.add("has-custom-cursor");

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let dx = mx;
  let dy = my;
  let rx = mx;
  let ry = my;
  let labelTarget = null;
  let placed = false;

  window.addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;

      const target = e.target.closest("[data-cursor], a, button");
      if (target !== labelTarget) {
        labelTarget = target;
        if (target) {
          const text = target.getAttribute("data-cursor");
          label.textContent = text || "";
          cursor.classList.toggle("is-active", Boolean(text));
        } else {
          cursor.classList.remove("is-active");
          label.textContent = "";
        }
      }

      cursor.classList.add("is-moving");
      requestMotion();
    },
    { passive: true }
  );

  motionFollowers.push(() => {
    const dotLeft = Math.hypot(mx - dx, my - dy);
    const ringLeft = Math.hypot(mx - rx, my - ry);
    if (dotLeft <= 0.5 && ringLeft <= 0.5) {
      if (!placed) return false;
      dx = mx;
      dy = my;
      rx = mx;
      ry = my;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      cursor.classList.remove("is-moving");
      placed = false;
      return false;
    }

    dx += (mx - dx) * 0.55;
    dy += (my - dy) * 0.55;
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    placed = true;
    return true;
  });
}

function initMagneticElements() {
  document.querySelectorAll(".magnetic").forEach((el) => {
    const pull = { tx: 0, ty: 0, x: 0, y: 0, settled: true };

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      pull.tx = (e.clientX - rect.left - rect.width / 2) * 0.24;
      pull.ty = (e.clientY - rect.top - rect.height / 2) * 0.24;
      requestMotion();
    });

    el.addEventListener("pointerleave", () => {
      pull.tx = 0;
      pull.ty = 0;
      requestMotion();
    });

    motionFollowers.push(() => {
      const left = Math.hypot(pull.tx - pull.x, pull.ty - pull.y);
      if (left <= 0.5) {
        if (pull.settled) return false;
        pull.x = pull.tx;
        pull.y = pull.ty;
        pull.settled = true;
        el.style.transform =
          pull.tx === 0 && pull.ty === 0 ? "" : `translate3d(${pull.x}px, ${pull.y}px, 0)`;
        return false;
      }

      pull.settled = false;
      pull.x += (pull.tx - pull.x) * 0.22;
      pull.y += (pull.ty - pull.y) * 0.22;
      el.style.transform = `translate3d(${pull.x}px, ${pull.y}px, 0)`;
      return true;
    });
  });
}

function initSpotlightAndTilt(enableTilt) {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    const canTilt = enableTilt && card.classList.contains("tilt-card");
    const tilt = canTilt ? { tx: 0, ty: 0, x: 0, y: 0, lift: 0, liftTo: 0, settled: true } : null;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      if (!tilt || document.documentElement.hasAttribute("data-wcag")) return;
      tilt.tx = (y / rect.height - 0.5) * -5;
      tilt.ty = (x / rect.width - 0.5) * 5;
      tilt.liftTo = -2;
      card.classList.add("is-tilting");
      requestMotion();
    });

    card.addEventListener("pointerleave", () => {
      if (!tilt) return;
      tilt.tx = 0;
      tilt.ty = 0;
      tilt.liftTo = 0;
      card.classList.remove("is-tilting");
      requestMotion();
    });

    if (!tilt) return;

    motionFollowers.push(() => {
      const left = Math.hypot(tilt.tx - tilt.x, tilt.ty - tilt.y) + Math.abs(tilt.liftTo - tilt.lift);
      if (left <= 0.05) {
        if (tilt.settled) return false;
        tilt.x = tilt.tx;
        tilt.y = tilt.ty;
        tilt.lift = tilt.liftTo;
        tilt.settled = true;
        card.style.transform =
          tilt.tx === 0 && tilt.ty === 0
            ? ""
            : `perspective(900px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) translateY(${tilt.lift.toFixed(2)}px)`;
        return false;
      }

      tilt.settled = false;
      tilt.x += (tilt.tx - tilt.x) * 0.18;
      tilt.y += (tilt.ty - tilt.y) * 0.18;
      tilt.lift += (tilt.liftTo - tilt.lift) * 0.18;
      card.style.transform = `perspective(900px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) translateY(${tilt.lift.toFixed(2)}px)`;
      return true;
    });
  });
}

function initRevealObserver() {
  const targets = document.querySelectorAll(".reveal-up, .reveal-fade");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initNavSpy(navLinks) {
  const sections = navLinks
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter((item) => item.section);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });

      let current = null;
      sections.forEach(({ section }) => {
        if (visible.has(section)) current = section;
      });

      const currentId = current ? `#${current.id}` : "";
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === currentId);
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach(({ section }) => observer.observe(section));
}

function initScrollChoreography() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const spineFill = document.getElementById("timeline-spine-fill");
  const timelineList = document.querySelector(".timeline__list");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  initNavSpy(navLinks);

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    if (header) header.classList.toggle("is-scrolled", scrollY > 36);

    if (spineFill && timelineList) {
      const rect = timelineList.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / Math.max(1, rect.height)));
      spineFill.style.transform = `scaleY(${progress.toFixed(4)})`;
    }
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();
}

function initWorkFilters() {
  const pills = document.querySelectorAll(".work .filter-pill");
  const cards = document.querySelectorAll(".work-card");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initPortfolioFilters() {
  const pills = document.querySelectorAll(".portfolio .filter-pill");
  const cards = document.querySelectorAll(".project-card");
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.portfolioFilter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const match =
          filter === "all" ||
          card.dataset.build === filter ||
          card.dataset.kind === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initStackLens() {
  const ledger = document.querySelector(".stack-ledger");
  const btns = document.querySelectorAll(".stack-lens-btn");
  const chips = document.querySelectorAll(".stack-chip");
  if (!ledger || !btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lens = btn.dataset.lens;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      if (lens === "all") {
        ledger.classList.remove("is-filtered");
        chips.forEach((c) => c.classList.remove("is-matched", "is-dimmed"));
        return;
      }

      ledger.classList.add("is-filtered");
      chips.forEach((chip) => {
        const tags = (chip.dataset.tags || "").split(",");
        const matched = tags.includes(lens);
        chip.classList.toggle("is-matched", matched);
        chip.classList.toggle("is-dimmed", !matched);
      });
    });
  });
}

function initCaseModal() {
  const modal = document.getElementById("case-modal");
  if (!modal) return;

  const kicker = document.getElementById("modal-kicker");
  const title = document.getElementById("modal-title");
  const summary = document.getElementById("modal-summary");
  const challenge = document.getElementById("modal-challenge");
  const execution = document.getElementById("modal-execution");
  const tags = document.getElementById("modal-tags");
  const landmarks = document.querySelectorAll("body > header, body > main, body > footer");
  let lastFocused = null;

  function setBackgroundInert(state) {
    landmarks.forEach((el) => {
      el.inert = state;
    });
  }

  function getFocusable() {
    return Array.from(
      modal.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
  }

  function openCase(id, triggerEl) {
    const data = CASE_STUDIES[id];
    if (!data) return;

    lastFocused = triggerEl instanceof HTMLElement ? triggerEl : document.activeElement;

    kicker.textContent = data.kicker;
    title.textContent = data.title;
    summary.textContent = data.summary;
    challenge.textContent = data.challenge;
    execution.innerHTML = data.execution.map((item) => `<li>${item}</li>`).join("");
    tags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setBackgroundInert(true);

    const closeBtn = modal.querySelector("button[data-close-modal], .case-modal__close");
    if (closeBtn instanceof HTMLElement) {
      closeBtn.focus();
    } else {
      const focusable = getFocusable();
      if (focusable[0]) focusable[0].focus();
    }
  }

  function closeCase() {
    modal.hidden = true;
    document.body.style.overflow = "";
    setBackgroundInert(false);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase, btn));
  });

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeCase);
  });

  window.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      closeCase();
      return;
    }
    if (e.key === "Tab") {
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
