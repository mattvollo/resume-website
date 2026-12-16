/* Renders resume.html from the shared data files (single source of truth) */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderHeader() {
  document.getElementById("r-name").textContent = siteConfig.name;
  document.getElementById("r-role").textContent =
    `${siteConfig.role} · ${siteConfig.clearance} · ${siteConfig.location}`;

  document.getElementById("r-contact").innerHTML =
    `<a href="mailto:${escapeHtml(siteConfig.email)}">${escapeHtml(siteConfig.email)}</a> · ${escapeHtml(siteConfig.certName)} (<a href="${escapeHtml(siteConfig.certUrl)}">verify</a>)`;

  document.getElementById("r-links").innerHTML =
    `<a href="${escapeHtml(siteConfig.githubUrl)}">github.com/mattvollo</a> · <a href="${escapeHtml(siteConfig.linkedinUrl)}">linkedin.com/in/mvollo</a> · <a href="https://vollo.dev">vollo.dev</a>`;
}

function renderAbout() {
  document.getElementById("r-about").textContent = siteConfig.about;
}

function renderExperience() {
  document.getElementById("r-experience").innerHTML = experienceData.map(job => `
    <article class="r-entry">
      <div class="r-entry-head">
        <span class="r-entry-title">${escapeHtml(job.role)} · ${escapeHtml(job.company)}</span>
        <span class="r-entry-dates">${escapeHtml(job.dates)}</span>
      </div>
      <p class="r-entry-sub">${escapeHtml(job.location)}</p>
      <ul>${job.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderProjects() {
  document.getElementById("r-projects").innerHTML = projectsData.map(p => `
    <article class="r-project">
      <span class="r-project-title">${escapeHtml(p.title)}</span>
      <span class="r-project-cat"> · ${escapeHtml(p.category)}</span>
      <p>${escapeHtml(p.summary)}</p>
      <ul>${p.notes.map(n => `<li>${escapeHtml(n)}</li>`).join("")}</ul>
      ${p.link ? `<p class="r-project-link"><a href="${escapeHtml(p.link)}">${escapeHtml(p.link)}</a></p>` : ""}
    </article>
  `).join("");
}

function renderSkills() {
  document.getElementById("r-skills").innerHTML = skillsData.map(s => `
    <div class="r-skill-row">
      <span class="r-skill-title">${escapeHtml(s.title)}</span>
      <span class="r-skill-items">${s.items.map(i => escapeHtml(i)).join(", ")}</span>
    </div>
  `).join("");
}

function renderEducation() {
  document.getElementById("r-education").innerHTML = educationData.map(item => `
    <article class="r-entry">
      <div class="r-entry-head">
        <span class="r-entry-title">${escapeHtml(item.degree)}</span>
        <span class="r-entry-dates">${escapeHtml(item.dates)}</span>
      </div>
      <p class="r-entry-sub">${escapeHtml(item.school)} · ${escapeHtml(item.location)}</p>
      <ul>${item.details.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderEducation();
});
