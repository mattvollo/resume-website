/* ─── Nav height ─────────────────────────────────────────────────────────── */
function updateNavHeight() {
  const inner = document.querySelector(".header-inner");
  if (!inner) return;
  document.documentElement.style.setProperty("--nav-height", `${inner.offsetHeight}px`);
}

/* ─── Theme toggle (persisted, defaults to system preference) ────────────── */
function setupThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function sync() {
    const dark = root.dataset.theme === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode etc. */ }
    sync();
  });

  /* Follow OS theme changes only when the user has not chosen explicitly */
  darkQuery.addEventListener("change", e => {
    let stored = null;
    try { stored = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (stored === "light" || stored === "dark") return;
    root.dataset.theme = e.matches ? "dark" : "light";
    sync();
  });

  sync();
}

/* ─── Compact header on scroll (Kit: 64/56px -> 48px, 200ms ease-out) ────── */
function setupHeaderCompact() {
  const root = document.documentElement;
  let compact = null;

  const update = () => {
    const next = window.scrollY > 40;
    if (next === compact) return;
    compact = next;
    root.classList.toggle("is-scrolled", next);
    /* --nav-height feeds scroll-margin-top; re-measure after the height transition */
    const inner = document.querySelector(".header-inner");
    if (inner) inner.addEventListener("transitionend", () => updateNavHeight(), { once: true });
    updateNavHeight();
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ─── Mobile menu ────────────────────────────────────────────────────────── */
function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const header = document.getElementById("site-header");
  const drawer = document.getElementById("mobile-nav");
  if (!toggle || !header || !drawer) return;

  const open  = () => { header.classList.add("nav-open");    toggle.setAttribute("aria-expanded", "true");  updateNavHeight(); };
  const close = () => { header.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); updateNavHeight(); };

  toggle.addEventListener("click", () => header.classList.contains("nav-open") ? close() : open());
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  document.addEventListener("click", e => { if (header.classList.contains("nav-open") && !header.contains(e.target)) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

/* ─── Copy to clipboard with toast ──────────────────────────────────────── */
function setupCopyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  const toast = document.getElementById("copy-toast");
  if (!btn || !toast) return;

  let toastTimer;
  const showToast = message => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  };

  btn.addEventListener("click", async () => {
    const email = btn.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied!");
    } catch (error) {
      // Clipboard API unavailable (permission denied or insecure context):
      // select the address so the user can copy it with the keyboard instead
      const range = document.createRange();
      range.selectNodeContents(btn);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      showToast("Press Ctrl+C to copy");
    }
  });
}

/* ─── Scrollbar fade in/out ──────────────────────────────────────────────── */
function setupScrollbar() {
  let scrollTimer;
  window.addEventListener("scroll", () => {
    document.documentElement.classList.add("is-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      document.documentElement.classList.remove("is-scrolling");
    }, 1200);
  }, { passive: true });
}

/* ─── Scroll spy ─────────────────────────────────────────────────────────── */
function setActiveNavLink(id) {
  document.querySelectorAll(".nav a[href^='#'], .nav-drawer a[href^='#']").forEach(a => {
    const isActive = a.getAttribute("href") === `#${id}`;
    a.classList.toggle("active", isActive);
    if (isActive) {
      a.setAttribute("aria-current", "true");
    } else {
      a.removeAttribute("aria-current");
    }
  });
}

function setupScrollSpy() {
  const sectionIds = ["about", "experience", "projects", "skills", "education"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  function getActiveId() {
    /* Classic scroll-spy: active section is the last one whose top has crossed
       a line just below the sticky header. Fixed 88px anchor offset matches
       .card-anchor scroll-margin-top and stays consistent regardless of the
       compact header animation state. At the absolute bottom of the page the
       last section is forced active so Education still claims the pill when
       the scroll clamp prevents it from reaching the line. */
    const trigger = 90; // 88px line + 2px epsilon
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    if (window.scrollY >= maxScroll - 1) return sections[sections.length - 1].id;

    let current = sections[0].id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= trigger) current = s.id;
      else break;
    }
    return current;
  }

  function onScroll() { setActiveNavLink(getActiveId()); }

  window.addEventListener("scroll",    onScroll, { passive: true });
  window.addEventListener("scrollend", onScroll, { passive: true });
  window.addEventListener("resize", () => { updateNavHeight(); onScroll(); }, { passive: true });
  onScroll();
}

/* ─── Copyright year ─────────────────────────────────────────────────────── */
function setupCopyrightYear() {
  const year = document.getElementById("copyright-year");
  if (!year) return;
  year.textContent = new Date().getFullYear();
}

/* ─── Init ───────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  setupCopyrightYear();
  updateNavHeight();
  setupMobileMenu();
  setupScrollSpy();
  setupCopyEmail();
  setupScrollbar();
  setupThemeToggle();
  setupHeaderCompact();
});
