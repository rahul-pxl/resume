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
