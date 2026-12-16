/* ─── Utilities ──────────────────────────────────────────────────────────── */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ─── Nav height ─────────────────────────────────────────────────────────── */
function updateNavHeight() {
  const inner = document.querySelector(".header-inner");
  if (!inner) return;
  document.documentElement.style.setProperty("--nav-height", `${inner.offsetHeight}px`);
}

/* ─── Copy to clipboard with toast ──────────────────────────────────────── */
function setupCopyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  const toast = document.getElementById("copy-toast");
  if (!btn || !toast) return;

  let toastTimer;
  btn.addEventListener("click", () => {
    const email = btn.dataset.copyEmail;
    navigator.clipboard.writeText(email).then(() => {
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
    }).catch(() => {
      // Fallback for browsers without clipboard API
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
    });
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

/* ─── Render: nav bar ────────────────────────────────────────────────────── */
function renderNav() {
  document.getElementById("header-slot").innerHTML = `
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <div class="brand">
          <h1>${escapeHtml(siteConfig.name)}</h1>
          <p>${escapeHtml(siteConfig.role)} &middot; ${escapeHtml(siteConfig.clearance)} &middot; ${escapeHtml(siteConfig.location)}</p>
        </div>
        <nav class="nav" id="desktop-nav" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
        <div class="header-actions">
          <button class="theme-toggle" id="theme-toggle" aria-pressed="false" aria-label="Switch to dark mode" title="Switch to dark mode">
            <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5z"/></svg>
            <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>
          </button>
          <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle menu">
            <svg class="icon-open"  viewBox="0 0 18 18"><line x1="2" y1="4"  x2="16" y2="4" /><line x1="2" y1="9"  x2="16" y2="9" /><line x1="2" y1="14" x2="16" y2="14"/></svg>
            <svg class="icon-close" viewBox="0 0 18 18"><line x1="3" y1="3"  x2="15" y2="15"/><line x1="15" y1="3" x2="3"  y2="15"/></svg>
          </button>
        </div>
      </div>
      <nav class="nav-drawer" id="mobile-nav" aria-label="Mobile primary">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
      </nav>
    </header>
  `;
}

/* ─── Render: hero ───────────────────────────────────────────────────────── */
function renderHero() {
  document.getElementById("hero-slot").innerHTML = `
    <section class="hero-section" aria-label="Introduction">
      <div class="hero-card">
        <h2>${escapeHtml(siteConfig.role)}</h2>
        <p>${escapeHtml(siteConfig.intro)}</p>
        <div class="hero-meta">
          <button
            class="pill pill-interactive"
            data-copy-email="${escapeHtml(siteConfig.email)}"
            aria-label="Copy email address"
            title="Click to copy"
          >
            <span>Email</span>
            ${escapeHtml(siteConfig.email)}
            <svg class="pill-icon" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="5" y="5" width="8" height="8" rx="1.5"/>
              <path d="M3 11V3h8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <a
            href="${escapeHtml(siteConfig.certUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="pill pill-interactive"
            title="Verify credential"
          >
            <span>Cert</span>
            ${escapeHtml(siteConfig.certName)}
            <svg class="pill-icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7 3H3.5A1.5 1.5 0 002 4.5v8A1.5 1.5 0 003.5 14h8A1.5 1.5 0 0013 12.5V9" stroke-linecap="round"/>
              <path d="M9 2h5v5" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="14" y1="2" x2="8" y2="8" stroke-linecap="round"/>
            </svg>
          </a>
          <a
            href="${escapeHtml(siteConfig.resumePath)}"
            download
            class="pill pill-interactive"
            title="Download resume PDF"
          >
            <span>Resume</span>
            PDF
            <svg class="pill-icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2v9" stroke-linecap="round"/>
              <path d="M4.5 8L8 11.5 11.5 8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M3 13.5h10" stroke-linecap="round"/>
            </svg>
          </a>
          <a
            href="${escapeHtml(siteConfig.githubUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="pill pill-interactive"
            title="GitHub profile (opens in a new tab)"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <svg class="pill-icon pill-icon-fill" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.21.67.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
            </svg>
            GitHub
            <svg class="pill-icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7 3H3.5A1.5 1.5 0 002 4.5v8A1.5 1.5 0 003.5 14h8A1.5 1.5 0 0013 12.5V9" stroke-linecap="round"/>
              <path d="M9 2h5v5" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="14" y1="2" x2="8" y2="8" stroke-linecap="round"/>
            </svg>
          </a>
          <a
            href="${escapeHtml(siteConfig.linkedinUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="pill pill-interactive"
            title="LinkedIn profile (opens in a new tab)"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <svg class="pill-icon pill-icon-fill" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/>
            </svg>
            LinkedIn
            <svg class="pill-icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7 3H3.5A1.5 1.5 0 002 4.5v8A1.5 1.5 0 003.5 14h8A1.5 1.5 0 0013 12.5V9" stroke-linecap="round"/>
              <path d="M9 2h5v5" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="14" y1="2" x2="8" y2="8" stroke-linecap="round"/>
            </svg>
          </a>
          <div class="pill"><span>Clearance</span> ${escapeHtml(siteConfig.clearance)}</div>
          <div class="pill"><span>Location</span> ${escapeHtml(siteConfig.location)}</div>
        </div>
      </div>
    </section>
    <div id="copy-toast" class="copy-toast" role="status" aria-live="polite">Email copied!</div>
  `;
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

/* ─── Content renderers ──────────────────────────────────────────────────── */
function renderAbout() {
  document.getElementById("about-text").textContent = siteConfig.about;
}

function renderExperience() {
  document.getElementById("experience-list").innerHTML = experienceData.map(job => `
    <article class="job">
      <h3>${escapeHtml(job.role)} &middot; ${escapeHtml(job.company)}</h3>
      <p class="meta">${escapeHtml(job.location)} &ensp;|&ensp; ${escapeHtml(job.dates)}</p>
      <ul>${job.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderProjects() {
  document.getElementById("projects-grid").innerHTML = projectsData.map(p => `
    <article class="card">
      <p class="meta">${escapeHtml(p.category)}</p>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.summary)}</p>
      <ul>${p.notes.map(n => `<li>${escapeHtml(n)}</li>`).join("")}</ul>
      ${p.link ? `<a class="project-link" href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.linkLabel ?? p.link)}
        <svg class="project-link-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6.5 3H4a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V9.5" stroke-linecap="round"/>
          <path d="M9.5 2h4.5v4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="14" y1="2" x2="7.5" y2="8.5" stroke-linecap="round"/>
        </svg></a>` : ""}
    </article>
  `).join("");
}

function renderSkills() {
  document.getElementById("skills-grid").innerHTML = skillsData.map(s => `
    <article class="card skill-card">
      <strong>${escapeHtml(s.title)}</strong>
      <div class="skill-pills">
        ${s.items.map(i => `<span class="skill-pill">${escapeHtml(i)}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderEducation() {
  document.getElementById("education-list").innerHTML = educationData.map(item => `
    <article class="education-item">
      <h3>${escapeHtml(item.degree)} &middot; ${escapeHtml(item.school)}</h3>
      <p class="meta">${escapeHtml(item.location)} &ensp;|&ensp; ${escapeHtml(item.dates)}</p>
      <ul>${item.details.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderFooter() {
  document.getElementById("footer-slot").innerHTML = `
    <footer class="site-footer">
      <div class="footer-card">
        <span>${escapeHtml(siteConfig.footerNote)}</span>
        <span class="footer-links">
          <a href="${escapeHtml(siteConfig.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${escapeHtml(siteConfig.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:${escapeHtml(siteConfig.email)}">${escapeHtml(siteConfig.email)}</a>
        </span>
      </div>
      <p class="footer-copy">${escapeHtml(siteConfig.copyright)}</p>
    </footer>
  `;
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
    const navH = document.querySelector(".header-inner")?.offsetHeight ?? 64;
    const sectionMargin = navH + 24;
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    if (window.scrollY >= maxScroll - 1) return sections[sections.length - 1].id;

    const reversed = [...sections].reverse();
    const found = reversed.find(s =>
      window.scrollY >= (s.getBoundingClientRect().top + window.scrollY) - sectionMargin
    );
    return found ? found.id : sections[0].id;
  }

  function onScroll() { setActiveNavLink(getActiveId()); }

  window.addEventListener("scroll",    onScroll, { passive: true });
  window.addEventListener("scrollend", onScroll, { passive: true });
  window.addEventListener("resize", () => { updateNavHeight(); onScroll(); }, { passive: true });
  onScroll();
}

/* ─── Init ───────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderHero();
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderEducation();
  renderFooter();

  updateNavHeight();
  setupMobileMenu();
  setupScrollSpy();
  setupCopyEmail();
  setupScrollbar();
  setupThemeToggle();
});
