import {
  CATEGORIES,
  PROJECTS,
  SERVICES,
  STACK_CATEGORY_RULES,
  WORKFLOW_STEPS,
} from "./projects.js";

const CONTACT_EMAIL = "espranav.computer@gmail.com";

const state = {
  category: "all",
  availability: "all",
  query: "",
  mobileMenuOpen: false,
};

let lastFocusedTrigger = null;
let lastFormattedBrief = "";

const els = {
  header: document.querySelector(".site-header"),
  mobileNavToggle: document.getElementById("mobile-nav-toggle"),
  mobileNav: document.getElementById("mobile-nav"),
  heroProjectCount: document.getElementById("hero-project-count"),
  quickLaunchLinks: document.getElementById("quick-launch-links"),
  metricBuilt: document.getElementById("metric-built"),
  metricLive: document.getElementById("metric-live"),
  metricAdmin: document.getElementById("metric-admin"),
  featuredGrid: document.getElementById("featured-grid"),
  projectsGrid: document.getElementById("projects-grid"),
  categoryFilters: document.getElementById("category-filters"),
  availabilityFilter: document.getElementById("availability-filter"),
  searchInput: document.getElementById("project-search"),
  resultsMeta: document.getElementById("results-meta"),
  emptyState: document.getElementById("empty-state"),
  resetFilters: document.getElementById("reset-filters"),
  servicesGrid: document.getElementById("services-grid"),
  workflowList: document.getElementById("workflow-list"),
  stackGrid: document.getElementById("stack-grid"),
  themeToggle: document.getElementById("theme-toggle"),
  copyEmail: document.getElementById("copy-email"),
  copyStatus: document.getElementById("copy-status"),
  inquiryForm: document.getElementById("inquiry-form"),
  inquiryTopic: document.getElementById("inquiry-topic"),
  inquiryProject: document.getElementById("inquiry-project"),
  inquiryName: document.getElementById("inquiry-name"),
  inquiryEmail: document.getElementById("inquiry-email"),
  inquiryMessage: document.getElementById("inquiry-message"),
  inquiryFeedback: document.getElementById("inquiry-feedback"),
  copyBriefBtn: document.getElementById("copy-brief-btn"),
  briefReadyPanel: document.getElementById("brief-ready-panel"),
  briefGmailLink: document.getElementById("brief-gmail-link"),
  briefMailtoLink: document.getElementById("brief-mailto-link"),
  briefCopyAgain: document.getElementById("brief-copy-again"),
  briefPreview: document.getElementById("brief-preview"),
  dialog: document.getElementById("project-dialog"),
  dialogCategory: document.getElementById("dialog-category"),
  dialogTitle: document.getElementById("dialog-title"),
  dialogCloseBtn: document.getElementById("dialog-close-btn"),
  dialogBody: document.getElementById("dialog-body"),
  dialogFooter: document.getElementById("dialog-footer"),
};

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for sandboxed iframes
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

/* ==========================================================================
   Theme Toggle (Synced with html[data-theme], meta[name="color-scheme"] & aria-pressed)
   ========================================================================== */

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

function getRenderedScheme() {
  return document.documentElement.dataset.theme === "dark" || colorSchemeMeta?.content === "dark"
    ? "dark"
    : "light";
}

function applyScheme(value) {
  const normalized = value === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = normalized;
  if (colorSchemeMeta) {
    colorSchemeMeta.content = normalized;
  }
  els.themeToggle.setAttribute("aria-pressed", String(normalized === "dark"));
}

applyScheme(getRenderedScheme());

els.themeToggle.addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  try {
    if (target === "light") {
      localStorage.removeItem("color-scheme");
    } else {
      localStorage.setItem("color-scheme", "dark");
    }
  } catch {}
  applyScheme(target);
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyScheme(event.newValue);
  }
});

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */

function setMobileMenuOpen(open) {
  state.mobileMenuOpen = open;
  els.mobileNavToggle.setAttribute("aria-expanded", String(open));
  els.mobileNav.hidden = !open;
}

els.mobileNavToggle.addEventListener("click", () => {
  setMobileMenuOpen(!state.mobileMenuOpen);
});

els.mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMobileMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (state.mobileMenuOpen && !els.header.contains(event.target)) {
    setMobileMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.mobileMenuOpen) {
    setMobileMenuOpen(false);
    els.mobileNavToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (state.mobileMenuOpen && window.innerWidth > 780) {
    setMobileMenuOpen(false);
  }
});

/* ==========================================================================
   Dialog Helpers
   ========================================================================== */

function closeProjectDialog({ restoreFocus = true } = {}) {
  const dialog = els.dialog;
  if (!dialog.open) return;

  dialog.close();

  if (restoreFocus && lastFocusedTrigger && document.contains(lastFocusedTrigger)) {
    lastFocusedTrigger.focus();
  }
  lastFocusedTrigger = null;
}

els.dialogCloseBtn.addEventListener("click", () => {
  closeProjectDialog();
});

els.dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProjectDialog();
});

// Reliable backdrop click dismissal across all browsers
els.dialog.addEventListener("click", (event) => {
  if (event.target === els.dialog) {
    closeProjectDialog();
  }
});

els.dialog.addEventListener("close", () => {
  els.dialog.returnValue = "";
});

/* ==========================================================================
   Dynamic Hero Summary, Availability Counts, Services & Tech Stack
   ========================================================================== */

function matchesCategory(project, categoryId) {
  if (categoryId === "all") return true;
  if (categoryId === "contrib") {
    return project.category === "contrib" || project.role === "Contributor";
  }
  return project.category === categoryId;
}

function getAvailabilityCounts() {
  return {
    all: PROJECTS.length,
    live: PROJECTS.filter((p) => Boolean(p.liveUrl)).length,
    admin: PROJECTS.filter((p) => Boolean(p.adminUrl)).length,
    public: PROJECTS.filter((p) => p.visibility === "public").length,
    netlify: PROJECTS.filter((p) => p.host.includes("Netlify")).length,
    vercel: PROJECTS.filter((p) => p.host.includes("Vercel")).length,
  };
}

function pluralize(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function renderHeroSummary() {
  const counts = getAvailabilityCounts();
  els.heroProjectCount.textContent = String(counts.all);
  els.metricBuilt.textContent = String(counts.all);
  els.metricLive.textContent = String(counts.live);
  els.metricAdmin.textContent = String(counts.admin);

  const featured = PROJECTS.filter((p) => p.featured && p.liveUrl);
  els.quickLaunchLinks.replaceChildren(
    ...featured.map((project) => {
      const shortLabel = project.title.split("—")[0].split("(")[0].trim();
      const link = createEl("a", "quick-link", `${shortLabel} ↗`);
      link.href = project.liveUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return link;
    })
  );
}

function renderAvailabilityOptions() {
  const counts = getAvailabilityCounts();
  const options = [
    ["all", `All availability (${counts.all})`],
    ["live", `Live deployed (${counts.live})`],
    ["admin", `Live Admin Portal (${counts.admin})`],
    ["public", `Public GitHub repo (${counts.public})`],
    ["netlify", `Netlify hosted (${counts.netlify})`],
    ["vercel", `Vercel hosted (${counts.vercel})`],
  ];

  els.availabilityFilter.replaceChildren(
    ...options.map(([value, label]) => {
      const opt = createEl("option", "", label);
      opt.value = value;
      return opt;
    })
  );
  els.availabilityFilter.value = state.availability;
}

function renderServicesSection() {
  els.servicesGrid.replaceChildren(
    ...SERVICES.map((service) => {
      const card = createEl("article", "service-card");
      card.append(
        createEl("span", "service-index", service.number),
        createEl("h3", "", service.title),
        createEl("p", "", service.description),
        createEl("p", "service-deliverables", service.deliverables)
      );
      return card;
    })
  );

  els.workflowList.replaceChildren(
    ...WORKFLOW_STEPS.map((item) => {
      const li = createEl("li");
      li.append(createEl("strong", "", item.step), createEl("p", "", item.detail));
      return li;
    })
  );
}

function renderStackSection() {
  const shippedSet = new Set(PROJECTS.flatMap((p) => p.stack));
  const counts = getAvailabilityCounts();

  els.stackGrid.replaceChildren(
    ...STACK_CATEGORY_RULES.map((group) => {
      const card = createEl("article", "stack-card");
      card.append(createEl("h3", "", group.title), createEl("p", "", group.description));

      const items = group.match.filter((tech) => shippedSet.has(tech));
      if (group.includeHostingCounts) {
        items.unshift(
          `Netlify (${pluralize(counts.netlify, "active site", "active sites")})`,
          `Vercel (${pluralize(counts.vercel, "deployment", "deployments")})`
        );
      }

      const ul = createEl("ul", "tag-list");
      for (const item of items) {
        ul.appendChild(createEl("li", "", item));
      }
      card.appendChild(ul);
      return card;
    })
  );
}

function populateInquiryProjects() {
  const defaultOpt = createEl("option", "", "General inquiry");
  defaultOpt.value = "";
  const projectOpts = PROJECTS.map((project) => {
    const opt = createEl("option", "", project.title);
    opt.value = project.id;
    return opt;
  });
  els.inquiryProject.replaceChildren(defaultOpt, ...projectOpts);
}

/* ==========================================================================
   Rendering Cards & Structured Case Study Modal
   ========================================================================== */

function createMediaFrame(project, { eager = false, dialog = false } = {}) {
  const frame = createEl("div", dialog ? "dialog-media-frame" : "card-media");
  const img = createEl("img", dialog ? "dialog-preview-image" : "card-image");
  img.src = project.image;
  img.alt = project.imageAlt ?? `${project.title} preview`;
  img.width = 1280;
  img.height = 800;
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";
  if (!dialog) {
    img.loading = eager ? "eager" : "lazy";
  }

  img.addEventListener("error", () => {
    const fallback = createEl("div", "card-media-fallback", `${project.title} — Live Preview`);
    frame.replaceChildren(fallback);
  });

  frame.appendChild(img);
  return frame;
}

function renderCard(project, { featured = false } = {}) {
  const article = createEl(
    "article",
    `project-card${featured ? " project-card--featured" : " project-card--archive"}`
  );
  article.dataset.accent = project.accent;

  // 1. Clipped Visual Preview Region
  const preview = createMediaFrame(project, { eager: featured, dialog: false });

  // 2. Header Region
  const header = createEl("header", "card-header");
  const metaLine = createEl("div", "card-meta-line");
  const metaParts = [];

  if (project.liveUrl) {
    metaParts.push(createEl("span", "meta-live", `Live · ${project.host}`));
  }
  if (project.adminUrl) {
    metaParts.push(createEl("span", "meta-admin", "Admin Portal"));
  }
  if (project.role) {
    metaParts.push(createEl("span", "meta-contrib", project.role));
  }

  metaParts.forEach((part, index) => {
    if (index > 0) {
      const sep = createEl("span", "meta-sep", "/");
      sep.setAttribute("aria-hidden", "true");
      metaLine.appendChild(sep);
    }
    metaLine.appendChild(part);
  });

  const title = createEl("h3", "card-title");
  let primaryTrigger = null;

  if (featured && project.liveUrl) {
    const titleLink = createEl("a", "card-trigger", project.title);
    titleLink.href = project.liveUrl;
    titleLink.target = "_blank";
    titleLink.rel = "noopener noreferrer";
    titleLink.setAttribute("aria-label", `${project.title} — open live app in new tab`);
    title.appendChild(titleLink);
    primaryTrigger = titleLink;
  } else {
    const titleBtn = createEl("button", "card-trigger", project.title);
    titleBtn.type = "button";
    titleBtn.setAttribute("aria-label", `${project.title} — inspect case study`);
    titleBtn.addEventListener("click", () => openProjectDialog(project, titleBtn));
    title.appendChild(titleBtn);
    primaryTrigger = titleBtn;
  }

  const subtitle = createEl("p", "card-subtitle", project.subtitle);
  header.append(metaLine, title, subtitle);

  // 3. Content Region
  const body = createEl("div", "card-body");
  body.appendChild(createEl("p", "card-summary", project.cardHook ?? project.summary));

  if (featured && project.caseStudy?.impact) {
    const impactLine = createEl("p", "card-impact");
    impactLine.append(createEl("strong", "", "Impact: "), document.createTextNode(project.caseStudy.impact));
    body.appendChild(impactLine);
  }

  const stackList = createEl("ul", "tag-list");
  stackList.setAttribute("aria-label", "Technologies used");
  const maxTags = featured ? 4 : 3;
  for (const tech of project.stack.slice(0, maxTags)) {
    stackList.appendChild(createEl("li", "", tech));
  }
  if (project.stack.length > maxTags) {
    stackList.appendChild(createEl("li", "", `+${project.stack.length - maxTags}`));
  }
  body.appendChild(stackList);

  // 4. Footer Region
  const footer = createEl("footer", "card-footer");

  if (project.liveUrl) {
    const liveLink = createEl("a", "button button--primary button--sm", project.ctaText ?? "Open Live App ↗");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.setAttribute("aria-label", `${project.ctaText ?? "Open live site"} for ${project.title}`);
    footer.appendChild(liveLink);
  }

  if (project.adminUrl) {
    const adminLink = createEl("a", "button button--admin button--sm", "Admin ↗");
    adminLink.href = project.adminUrl;
    adminLink.target = "_blank";
    adminLink.rel = "noopener noreferrer";
    adminLink.setAttribute("aria-label", `Open admin portal for ${project.title}`);
    footer.appendChild(adminLink);
  }

  if (project.visibility === "public") {
    const repoLink = createEl("a", "button button--ghost button--sm", "GitHub ↗");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.setAttribute("aria-label", `Open GitHub repository for ${project.title}`);
    footer.appendChild(repoLink);
  }

  const inspectBtn = createEl("button", "button button--secondary button--sm inspect-btn", "Case Study");
  inspectBtn.type = "button";
  inspectBtn.addEventListener("click", () => openProjectDialog(project, inspectBtn));
  footer.appendChild(inspectBtn);

  // Clean, cross-browser card click delegation (preserves text selection & child controls)
  article.addEventListener("click", (event) => {
    if (event.target.closest("a, button, input, select, textarea")) return;
    if (window.getSelection && window.getSelection().toString().trim().length > 0) return;
    if (primaryTrigger) {
      primaryTrigger.click();
    }
  });

  article.append(preview, header, body, footer);
  return article;
}

function jumpToWalkthroughForProject(project) {
  els.inquiryTopic.value = "Code Walkthrough (Private Repo)";
  els.inquiryProject.value = project.id;
  if (!els.inquiryMessage.value.trim()) {
    els.inquiryMessage.value = `Hi Pranav, I'd love a walkthrough of ${project.title} and how it was architected.`;
  }
  clearInquiryFeedback();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    els.inquiryName.focus({ preventScroll: true });
  }, 250);
}

function openProjectDialog(project, triggerEl = null) {
  lastFocusedTrigger = triggerEl ?? document.activeElement;

  els.dialogCategory.textContent = `${project.categoryLabel} · Updated ${project.updatedAt}`;
  els.dialogTitle.textContent = project.title;

  els.dialogBody.replaceChildren();
  els.dialogBody.scrollTop = 0;

  els.dialogBody.appendChild(createMediaFrame(project, { eager: true, dialog: true }));
  els.dialogBody.appendChild(createEl("p", "dialog-lead", project.summary));

  // Problem / Solution / Impact triad
  if (project.caseStudy) {
    const triad = createEl("div", "case-study-triad");
    const triadItems = [
      ["Problem", project.caseStudy.problem],
      ["Solution", project.caseStudy.solution],
      ["Impact", project.caseStudy.impact],
    ];
    for (const [heading, copy] of triadItems) {
      const block = createEl("section", "case-study-block");
      block.append(createEl("h3", "", heading), createEl("p", "", copy));
      triad.appendChild(block);
    }
    els.dialogBody.appendChild(triad);
  }

  // Highlights section
  const highlightsSec = createEl("section", "dialog-section");
  highlightsSec.appendChild(createEl("h3", "", "What I Built"));
  const list = createEl("ul", "highlights-list");
  for (const item of project.whatIBuilt) {
    list.appendChild(createEl("li", "", item));
  }
  highlightsSec.appendChild(list);
  els.dialogBody.appendChild(highlightsSec);

  // Stack section
  const stackSec = createEl("section", "dialog-section");
  stackSec.appendChild(createEl("h3", "", "Stack & Dependencies"));
  const stackList = createEl("ul", "tag-list");
  for (const tech of project.stack) {
    stackList.appendChild(createEl("li", "", tech));
  }
  stackSec.appendChild(stackList);
  els.dialogBody.appendChild(stackSec);

  // Metadata grid
  const metaGrid = createEl("dl", "dialog-meta-grid");
  const sourceValue =
    project.visibility === "public"
      ? `${project.repoName} (public)`
      : "Private (walkthrough on request)";
  const metaPairs = [
    ["Source Code", sourceValue],
    ["Hosting", project.host],
    ["Status", project.statusNote],
    ["Last Updated", project.updatedAt],
  ];
  for (const [dtText, ddText] of metaPairs) {
    const item = createEl("div", "dialog-meta-item");
    item.append(createEl("dt", "", dtText), createEl("dd", "", ddText));
    metaGrid.appendChild(item);
  }
  els.dialogBody.appendChild(metaGrid);

  // Footer links
  els.dialogFooter.replaceChildren();
  if (project.liveUrl) {
    const liveBtn = createEl("a", "button button--primary", "Open Live Site ↗");
    liveBtn.href = project.liveUrl;
    liveBtn.target = "_blank";
    liveBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(liveBtn);
  }
  if (project.adminUrl) {
    const adminBtn = createEl("a", "button button--admin", "Open Admin Portal ↗");
    adminBtn.href = project.adminUrl;
    adminBtn.target = "_blank";
    adminBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(adminBtn);
  }
  if (project.visibility === "public") {
    const ghBtn = createEl("a", "button button--ghost", "View Public Repo ↗");
    ghBtn.href = project.repoUrl;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(ghBtn);
  }

  const walkthroughBtn = createEl("button", "button button--secondary", "Request Walkthrough");
  walkthroughBtn.type = "button";
  walkthroughBtn.addEventListener("click", () => {
    closeProjectDialog({ restoreFocus: false });
    jumpToWalkthroughForProject(project);
  });
  els.dialogFooter.appendChild(walkthroughBtn);

  const closeBtn = createEl("button", "button button--ghost", "Close");
  closeBtn.type = "button";
  closeBtn.addEventListener("click", () => closeProjectDialog());
  els.dialogFooter.appendChild(closeBtn);

  els.dialog.showModal();
}

/* ==========================================================================
   Filtering & Project Archive Rendering
   ========================================================================== */

function matchesFilters(project) {
  if (!matchesCategory(project, state.category)) {
    return false;
  }

  if (state.availability === "live" && !project.liveUrl) return false;
  if (state.availability === "admin" && !project.adminUrl) return false;
  if (state.availability === "public" && project.visibility !== "public") return false;
  if (state.availability === "netlify" && !project.host.includes("Netlify")) return false;
  if (state.availability === "vercel" && !project.host.includes("Vercel")) return false;

  if (state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    const haystack = [
      project.title,
      project.subtitle,
      project.summary,
      project.categoryLabel,
      project.repoName,
      project.host,
      project.caseStudy?.problem ?? "",
      project.caseStudy?.solution ?? "",
      project.caseStudy?.impact ?? "",
      ...project.stack,
      ...project.whatIBuilt,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  return true;
}

function renderCategoryPills() {
  els.categoryFilters.replaceChildren();
  for (const cat of CATEGORIES) {
    const count = PROJECTS.filter((p) => matchesCategory(p, cat.id)).length;

    const btn = createEl("button", "filter-btn", `${cat.label} (${count})`);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(state.category === cat.id));
    btn.addEventListener("click", () => {
      state.category = cat.id;
      renderCategoryPills();
      renderProjectArchive();
    });
    els.categoryFilters.appendChild(btn);
  }
}

function renderFeatured() {
  const featured = PROJECTS.filter((p) => p.featured);
  els.featuredGrid.replaceChildren(...featured.map((p) => renderCard(p, { featured: true })));
}

function renderProjectArchive() {
  const filtered = PROJECTS.filter(matchesFilters);
  els.projectsGrid.replaceChildren(...filtered.map((p) => renderCard(p, { featured: false })));

  els.resultsMeta.textContent = `Showing ${filtered.length} of ${PROJECTS.length} builds`;
  els.emptyState.hidden = filtered.length > 0;
}

els.searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  renderProjectArchive();
});

els.availabilityFilter.addEventListener("change", (e) => {
  state.availability = e.target.value;
  renderProjectArchive();
});

els.resetFilters.addEventListener("click", () => {
  state.category = "all";
  state.availability = "all";
  state.query = "";
  els.searchInput.value = "";
  els.availabilityFilter.value = "all";
  renderCategoryPills();
  renderProjectArchive();
  els.searchInput.focus();
});

/* ==========================================================================
   Direct Email Copy & Walkthrough Inquiry Composer
   ========================================================================== */

els.copyEmail.addEventListener("click", async () => {
  const email = els.copyEmail.dataset.email || CONTACT_EMAIL;
  const copied = await copyTextToClipboard(email);
  els.copyStatus.textContent = copied
    ? `Copied ${email} to clipboard.`
    : `Email: ${email}`;
});

function clearInquiryFeedback() {
  els.inquiryFeedback.textContent = "";
  els.inquiryFeedback.removeAttribute("data-state");
  els.inquiryName.classList.remove("is-error");
  els.inquiryMessage.classList.remove("is-error");
}

function validateAndBuildBrief() {
  clearInquiryFeedback();
  const name = els.inquiryName.value.trim();
  const email = els.inquiryEmail.value.trim();
  const topic = els.inquiryTopic.value;
  const projectId = els.inquiryProject.value;
  const message = els.inquiryMessage.value.trim();

  if (!name) {
    els.inquiryName.classList.add("is-error");
    els.inquiryFeedback.dataset.state = "error";
    els.inquiryFeedback.textContent = "Please add your name before preparing or copying your brief.";
    els.inquiryName.focus();
    return null;
  }

  if (!message) {
    els.inquiryMessage.classList.add("is-error");
    els.inquiryFeedback.dataset.state = "error";
    els.inquiryFeedback.textContent = "Please add a short note on what you'd like to discuss.";
    els.inquiryMessage.focus();
    return null;
  }

  const project = PROJECTS.find((p) => p.id === projectId);
  const projectTitle = project ? project.title : "General Inquiry";
  const subject = `[Portfolio] ${topic}${project ? ` — ${project.title}` : ""} (${name})`;
  const bodyLines = [
    `Hi Pranav,`,
    ``,
    `Inquiry Type: ${topic}`,
    `Project Reference: ${projectTitle}`,
    `From: ${name}${email ? ` (${email})` : ""}`,
    ``,
    `Details:`,
    message,
  ];
  const body = bodyLines.join("\n");
  const fullText = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, fullText, mailtoHref, gmailHref };
}

function showReadyBrief(brief) {
  lastFormattedBrief = brief.fullText;
  els.briefGmailLink.href = brief.gmailHref;
  els.briefMailtoLink.href = brief.mailtoHref;
  els.briefPreview.textContent = brief.fullText;
  els.briefReadyPanel.hidden = false;
}

els.inquiryName.addEventListener("input", () => {
  els.inquiryName.classList.remove("is-error");
  if (els.inquiryFeedback.dataset.state === "error") clearInquiryFeedback();
});

els.inquiryMessage.addEventListener("input", () => {
  els.inquiryMessage.classList.remove("is-error");
  if (els.inquiryFeedback.dataset.state === "error") clearInquiryFeedback();
});

els.inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const brief = validateAndBuildBrief();
  if (!brief) return;

  showReadyBrief(brief);
  els.inquiryFeedback.textContent = `Brief prepared for ${CONTACT_EMAIL} — choose Gmail Web, Mail App, or Copy below.`;
});

async function handleCopyBrief() {
  const brief = validateAndBuildBrief();
  if (!brief) return;

  showReadyBrief(brief);
  const copied = await copyTextToClipboard(brief.fullText);
  els.inquiryFeedback.textContent = copied
    ? "Formatted brief copied to clipboard — ready to paste into email or chat."
    : "Brief shown below — select and copy it directly or open Gmail Web.";
}

els.copyBriefBtn.addEventListener("click", handleCopyBrief);

els.briefCopyAgain.addEventListener("click", async () => {
  if (!lastFormattedBrief) return;
  const copied = await copyTextToClipboard(lastFormattedBrief);
  els.inquiryFeedback.textContent = copied
    ? "Formatted brief copied to clipboard."
    : "Select the preview text below to copy manually.";
});

/* ==========================================================================
   Initialize Page
   ========================================================================== */

renderHeroSummary();
renderAvailabilityOptions();
renderFeatured();
renderCategoryPills();
renderProjectArchive();
renderServicesSection();
renderStackSection();
populateInquiryProjects();
