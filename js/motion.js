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
      "Engineered production A/B and multivariate experiments across VWO, Kameleoon, Intellimize, and Varify.io on React/Angular SPAs, WordPress, Shopify, and HubSpot sites—supporting client conversion lifts of 50%–200%.",
    challenge:
      "Modern B2B SaaS marketing sites run on dynamic SPAs, hydration frameworks, and strict CSPs where naive DOM scripts cause FOOC (flash of original content) or break event handlers.",
    execution: [
      "Used MutationObserver and History API route listeners to keep experiments resilient across SPA route changes.",
      "Applied anti-flicker pre-hide gates and synchronous style injection to keep client-side test flicker minimal (~5–10 ms).",
      "Structured modular ES6+/TypeScript experiment bundles isolated from host site regressions.",
      "Verified cross-browser parity, Core Web Vitals, and responsive breakpoints prior to launch.",
    ],
    tags: ["TypeScript", "VWO", "Kameleoon", "Intellimize", "Varify.io", "DOM APIs"],
  },
  "ai-skills": {
    kicker: "SPIRALYZE · AI-ASSISTED WORKFLOW",
    title: "AI-Assisted Engineering & Custom Workflows",
    summary:
      "Created custom workflows and reusable AI agent skills across Antigravity, Cursor, Claude, and GitHub Copilot—codified from 5 years of production frontend & experiment architecture to accelerate delivery and protect Core Web Vitals.",
    challenge:
      "High-velocity engineering teams repeatedly solve the same DOM polling, SPA route-watching, form-wrapping, and responsive layout patterns across dozens of client codebases.",
    execution: [
      "Built reusable AI agent skills & rulesets in Antigravity, Cursor, Claude, and Copilot for SPA observers, flicker guards, accessible modals, and sticky CTAs.",
      "Standardized naming conventions, CSS isolation prefixes, and cross-browser/device QA checklists across components.",
      "Accelerated variant and UI scaffolding while maintaining hands-on code review, runtime performance, and clean production handoffs.",
    ],
    tags: ["Antigravity", "Cursor", "Claude", "GitHub Copilot", "AI Agent Skills", "Web Perf"],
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
      "Built full-stack web apps with PHP/Laravel, Angular/AngularJS, Node.js, and LoopBack.io.",
      "Integrated third-party REST APIs, JSON data services, and Shopify/WordPress e-commerce flows.",
      "Handled full lifecycle delivery from technical discovery and UI design to VPS deployment and maintenance.",
    ],
    tags: ["Laravel", "PHP", "Angular", "Node.js", "LoopBack.io", "REST APIs", "Shopify"],
  },
};

export function initMotion({ showToast } = {}) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  initRevealObserver();
  initScrollChoreography();
  initSpotlightAndTilt(finePointer && !prefersReduced);
  initWorkFilters();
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

function initCustomCursor() {
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");
  if (!cursor || !dot || !ring || !label) return;

  document.body.classList.add("has-custom-cursor");

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  window.addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;

      const target = e.target.closest("[data-cursor], a, button");
      if (target) {
        const text = target.getAttribute("data-cursor");
        label.textContent = text || "";
        cursor.classList.toggle("is-active", Boolean(text));
      } else {
        cursor.classList.remove("is-active");
        label.textContent = "";
      }
    },
    { passive: true }
  );

  function tick() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initMagneticElements() {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

function initSpotlightAndTilt(enableTilt) {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      if (enableTilt && card.classList.contains("tilt-card")) {
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("tilt-card")) {
        card.style.transform = "";
      }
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

function initScrollChoreography() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const spineFill = document.getElementById("timeline-spine-fill");
  const timelineList = document.querySelector(".timeline__list");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (header) header.classList.toggle("is-scrolled", scrollY > 36);

    if (spineFill && timelineList) {
      const rect = timelineList.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / Math.max(1, rect.height)));
      spineFill.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.35) {
        currentId = `#${sec.id}`;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === currentId);
    });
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
      pills.forEach((p) => p.classList.toggle("is-active", p === pill));
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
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
      btns.forEach((b) => b.classList.toggle("is-active", b === btn));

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

  function openCase(id) {
    const data = CASE_STUDIES[id];
    if (!data) return;

    kicker.textContent = data.kicker;
    title.textContent = data.title;
    summary.textContent = data.summary;
    challenge.textContent = data.challenge;
    execution.innerHTML = data.execution.map((item) => `<li>${item}</li>`).join("");
    tags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCase() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase));
  });

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeCase);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeCase();
  });
}
