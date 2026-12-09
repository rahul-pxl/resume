import { initWebGLHero } from "./webgl-hero.js?v=20261209";
import { initArchitectureLab } from "./architecture.js?v=20261209";
import { initMotion } from "./motion.js?v=20261209";

document.documentElement.classList.remove("no-js");

function runPreloader() {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloader-bar");
  const counter = document.getElementById("preloader-counter");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finish = () => {
    document.body.classList.add("is-ready");
    if (preloader) preloader.classList.add("is-done");
    document.querySelectorAll(".hero .reveal-fade").forEach((el) => el.classList.add("is-visible"));
  };

  if (!preloader || prefersReduced) {
    finish();
    return;
  }

  let progress = 0;
  const start = performance.now();
  const duration = 620;

  function step(now) {
    const elapsed = now - start;
    progress = Math.min(100, Math.round((elapsed / duration) * 100));
    if (bar) bar.style.width = `${progress}%`;
    if (counter) counter.textContent = `${String(progress).padStart(3, "0")}%`;

    if (progress < 100) {
      requestAnimationFrame(step);
    } else {
      setTimeout(finish, 90);
    }
  }

  requestAnimationFrame(step);
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.inert = !open;
    drawer.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const firstFocusable = drawer.querySelector("a, button");
      if (firstFocusable) firstFocusable.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  };

  drawer.inert = !drawer.classList.contains("is-open");

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    setOpen(!isOpen, isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false, false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false, true);
    }
  });
}

function initLiveClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;

  const update = () => {
    const now = new Date();
    const ist = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    const est = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    clockEl.textContent = `IST ${ist} · US EST ${est}`;
  };

  update();
  setInterval(update, 30000);
}

function createToast() {
  const toastEl = document.getElementById("toast");
  let timer = null;
  return (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  };
}

function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initThemeToggle(showToast) {
  const btn = document.getElementById("theme-toggle");
  const meta = document.getElementById("theme-color-meta");
  if (!btn) return;

  const applyTheme = (theme, announce = false) => {
    const isLight = theme === "light";
    document.documentElement.setAttribute("data-theme", theme);
    btn.setAttribute("aria-pressed", String(isLight));
    if (meta) meta.setAttribute("content", isLight ? "#f6f7fa" : "#06070a");
    try {
      localStorage.setItem("rahuld-theme", theme);
    } catch {
      // ignore storage errors
    }
    if (announce && showToast) {
      showToast(isLight ? "Light mode enabled" : "Dark mode enabled");
    }
  };

  const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(current, false);

  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next, true);
  });
}

function initWcagToggle(showToast) {
  const btn = document.getElementById("wcag-toggle");
  if (!btn) return;

  const applyWcag = (enabled, announce = false) => {
    if (enabled) {
      document.documentElement.setAttribute("data-wcag", "true");
    } else {
      document.documentElement.removeAttribute("data-wcag");
    }
    btn.setAttribute("aria-pressed", String(enabled));
    try {
      localStorage.setItem("rahuld-wcag", String(enabled));
    } catch {
      // ignore storage errors
    }
    if (announce && showToast) {
      showToast(enabled ? "WCAG 2.1 AA mode enabled" : "Default visual mode restored");
    }
  };

  const isEnabled = document.documentElement.hasAttribute("data-wcag");
  applyWcag(isEnabled, false);

  btn.addEventListener("click", () => {
    const next = !document.documentElement.hasAttribute("data-wcag");
    applyWcag(next, true);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const showToast = createToast();
  const fpsEl = document.getElementById("hud-fps");
  const coordsEl = document.getElementById("hud-coords");

  runPreloader();
  initCurrentYear();
  initThemeToggle(showToast);
  initWcagToggle(showToast);
  initMobileMenu();
  initLiveClock();
  initArchitectureLab();
  initMotion({ showToast });

  initWebGLHero({
    onTelemetry: ({ fps, x, y }) => {
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      if (coordsEl) coordsEl.textContent = `X ${x.toFixed(2)} · Y ${y.toFixed(2)}`;
    },
  });
});
