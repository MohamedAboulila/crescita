/* Crescita — theme, reveal, small shared behaviour.
   Language lives in ar.js; this file never touches text nodes. */
(() => {
  "use strict";

  const root = document.documentElement;
  const STORE = "crescita-theme";

  const isArabic = () => root.lang === "ar";

  function applyTheme(theme) {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0B1826" : "#F1EFE3");
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", isArabic()
        ? (theme === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن")
        : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode"));
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }

  // ?theme=dark|light forces a theme for a link or a screenshot.
  const forcedTheme = new URLSearchParams(location.search).get("theme");
  if (forcedTheme === "dark" || forcedTheme === "light") applyTheme(forcedTheme);

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  applyTheme(currentTheme());

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-theme-toggle]");
    if (!btn) return;
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(STORE, next); } catch (e) {}
  });

  // Keep the theme button's label in the page's current language.
  document.addEventListener("crescita:lang", () => applyTheme(currentTheme()));

  // Scroll reveal. Sections arrive once; nothing re-hides.
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  // Deep links inside the page should land under the sticky header.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
})();
