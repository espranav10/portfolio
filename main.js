import { CATEGORIES, PROJECTS } from "./projects.js";

const PREVIEW_LABELS = {
  guides: "153+ Guides · Local Archive",
  grading: "PDF → Rubric → Confidence",
  "qr-menu": "QR Table Order · /admin",
  orders: "Delivery & Kitchen POS",
  fleet: "Self-Drive · COK / CCJ",
  estimator: "Fleet Filter · Trip Cost",
  wellness: "Rituals · WhatsApp Book",
  restaurant: "Menu · Location Showcase",
  calendar: "Date-Aware Slot Booking",
  cards: "TCG Catalog · Auctions",
  realestate: "Property Feed · GenAI",
  "field-guide": "QR Guide · 69 Plants · 200 Frames",
};

const state = {
  category: "all",
  availability: "all",
  query: "",
};

const els = {
  featuredGrid: document.getElementById("featured-grid"),
  projectsGrid: document.getElementById("projects-grid"),
  categoryFilters: document.getElementById("category-filters"),
  availabilityFilter: document.getElementById("availability-filter"),
  searchInput: document.getElementById("project-search"),
  resultsMeta: document.getElementById("results-meta"),
  emptyState: document.getElementById("empty-state"),
  resetFilters: document.getElementById("reset-filters"),
  themeToggle: document.getElementById("theme-toggle"),
  copyEmail: document.getElementById("copy-email"),
  copyStatus: document.getElementById("copy-status"),
  dialog: document.getElementById("project-dialog"),
  dialogCategory: document.getElementById("dialog-category"),
  dialogTitle: document.getElementById("dialog-title"),
  dialogBody: document.getElementById("dialog-body"),
  dialogFooter: document.getElementById("dialog-footer"),
};

/* ==========================================================================
   Theme Toggle (follows dark-mode-toggle guidance)
   ========================================================================== */

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkMedia.matches ? "dark" : "light";
}

function getRenderedScheme() {
  const current = colorSchemeMeta.content;
  if (current === "light" || current === "dark") return current;
  return getSystemScheme();
}

function applyScheme(value) {
  colorSchemeMeta.content = value === "light" || value === "dark" ? value : "light dark";
}

els.themeToggle.addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const system = getSystemScheme();
  try {
    if (target === system) {
      localStorage.removeItem("color-scheme");
      applyScheme("light dark");
    } else {
      localStorage.setItem("color-scheme", target);
      applyScheme(target);
    }
  } catch {
    applyScheme(target === system ? "light dark" : target);
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyScheme(event.newValue);
  }
});

/* ==========================================================================
   Dialog & Top-Layer Fallback Helpers
   ========================================================================== */

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeProjectDialog() {
  const dialog = els.dialog;
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
}

// Fallback for browsers lacking HTMLDialogElement closedby="any"
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  els.dialog.addEventListener("pointerdown", (e) => {
    pressedOutside = outside(e, els.dialog);
  });
  els.dialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e, els.dialog)) {
      closeProjectDialog();
    }
  });
}

els.dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProjectDialog();
});

els.dialog.addEventListener("close", () => {
  els.dialog.returnValue = "";
});

/* ==========================================================================
   Rendering Cards & Project Modal
   ========================================================================== */

function getDisplayHost(project) {
  if (project.liveUrl) {
    return new URL(project.liveUrl).hostname;
  }
  return project.repoName.includes("/")
    ? `github.com/${project.repoName}`
    : `github.com/espranav10/${project.repoName}`;
}

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderCard(project, { featured = false, animateReveal = true } = {}) {
  const article = createEl(
    "article",
    `project-card${featured ? " project-card--featured" : ""}${animateReveal ? " reveal-on-scroll" : ""}`
  );
  article.dataset.accent = project.accent;

  // 1. Visual Preview Region (.media)
  const preview = createEl("div", "media card-preview");
  preview.setAttribute("aria-hidden", "true");

  const chrome = createEl("div", "preview-chrome");
  const dots = createEl("span", "preview-dots");
  dots.append(createEl("span"), createEl("span"), createEl("span"));
  const hostSpan = createEl("span", "preview-host", getDisplayHost(project));
  chrome.append(dots, hostSpan);

  const wireframe = createEl("div", "preview-wireframe");
  const bars = createEl("div", "wireframe-bars");
  bars.append(
    createEl("span", "wireframe-bar"),
    createEl("span", "wireframe-bar is-mid"),
    createEl("span", "wireframe-bar is-short")
  );
  const badge = createEl("span", "wireframe-badge", PREVIEW_LABELS[project.previewType] ?? project.categoryLabel);
  wireframe.append(bars, badge);
  preview.append(chrome, wireframe);

  // 2. Header Region (<header>)
  const header = createEl("header", "card-header");
  const metaRow = createEl("div", "card-meta-row");
  const catPill = createEl("span", "pill", project.categoryLabel);
  metaRow.appendChild(catPill);

  if (project.liveUrl) {
    const livePill = createEl("span", "pill pill--live", `Live · ${project.host}`);
    metaRow.appendChild(livePill);
  }
  if (project.visibility === "public") {
    metaRow.appendChild(createEl("span", "pill pill--public", "Public Repo"));
  }
  if (project.role) {
    metaRow.appendChild(createEl("span", "pill pill--contrib", project.role));
  }
  if (project.isComplex) {
    metaRow.appendChild(createEl("span", "pill pill--complex", "Complex Build"));
  }
  if (project.hasAdmin) {
    metaRow.appendChild(createEl("span", "pill pill--admin", "Admin Dashboard"));
  }

  const title = createEl("h3", "card-title", project.title);
  const subtitle = createEl("p", "card-subtitle", project.subtitle);
  header.append(metaRow, title, subtitle);

  // 3. Content Region (<div>)
  const body = createEl("div", "card-body");
  body.appendChild(createEl("p", "card-summary", project.summary));

  const stackList = createEl("ul", "tag-list");
  stackList.setAttribute("aria-label", "Technologies used");
  for (const tech of project.stack.slice(0, featured ? 6 : 4)) {
    stackList.appendChild(createEl("li", "", tech));
  }
  if (project.stack.length > (featured ? 6 : 4)) {
    stackList.appendChild(createEl("li", "", `+${project.stack.length - (featured ? 6 : 4)}`));
  }
  body.appendChild(stackList);

  // 4. Footer Region (<footer>)
  const footer = createEl("footer", "card-footer");

  if (project.liveUrl) {
    const liveLink = createEl("a", "button button--primary button--sm", "Live Site ↗");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.setAttribute("aria-label", `Open live site for ${project.title}`);
    footer.appendChild(liveLink);
  }

  const repoLabel = project.visibility === "public" ? "GitHub ↗" : "Repo (Private) ↗";
  const repoLink = createEl("a", "button button--ghost button--sm", repoLabel);
  repoLink.href = project.repoUrl;
  repoLink.target = "_blank";
  repoLink.rel = "noopener noreferrer";
  repoLink.setAttribute("aria-label", `Open GitHub repository for ${project.title}`);
  footer.appendChild(repoLink);

  const inspectBtn = createEl("button", "button button--secondary button--sm inspect-btn", "Inspect Build");
  inspectBtn.type = "button";
  inspectBtn.addEventListener("click", () => openProjectDialog(project));
  footer.appendChild(inspectBtn);

  article.append(preview, header, body, footer);
  return article;
}

function openProjectDialog(project) {
  els.dialogCategory.textContent = `${project.categoryLabel} · Updated ${project.updatedAt}`;
  els.dialogTitle.textContent = project.title;

  els.dialogBody.replaceChildren();

  const lead = createEl("p", "dialog-lead", project.summary);
  els.dialogBody.appendChild(lead);

  // Highlights section
  const highlightsSec = createEl("section", "dialog-section");
  highlightsSec.appendChild(createEl("h2", "", "What I Built"));
  const list = createEl("ul", "highlights-list");
  for (const item of project.whatIBuilt) {
    list.appendChild(createEl("li", "", item));
  }
  highlightsSec.appendChild(list);
  els.dialogBody.appendChild(highlightsSec);

  // Stack section
  const stackSec = createEl("section", "dialog-section");
  stackSec.appendChild(createEl("h2", "", "Stack & Dependencies"));
  const stackList = createEl("ul", "tag-list");
  for (const tech of project.stack) {
    stackList.appendChild(createEl("li", "", tech));
  }
  stackSec.appendChild(stackList);
  els.dialogBody.appendChild(stackSec);

  // Metadata grid
  const capabilities = [
    project.isComplex ? "Complex Build" : "Focused Web App",
    ...(project.hasAdmin ? ["Admin Dashboard"] : []),
  ].join(" · ");

  const metaGrid = createEl("dl", "dialog-meta-grid");
  const metaPairs = [
    ["Repository", `${project.repoName} (${project.visibility})`],
    ["Hosting", project.host],
    ["Architecture", capabilities],
    ["Status", project.statusNote],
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
  if (project.secondaryLiveUrl) {
    const altBtn = createEl("a", "button button--secondary", "Vercel Mirror ↗");
    altBtn.href = project.secondaryLiveUrl;
    altBtn.target = "_blank";
    altBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(altBtn);
  }
  const ghBtn = createEl(
    "a",
    "button button--ghost",
    project.visibility === "public" ? "View Public Repo ↗" : "Open GitHub Repo ↗"
  );
  ghBtn.href = project.repoUrl;
  ghBtn.target = "_blank";
  ghBtn.rel = "noopener noreferrer";
  els.dialogFooter.appendChild(ghBtn);

  const closeBtn = createEl("button", "button button--secondary", "Close");
  closeBtn.type = "button";
  closeBtn.addEventListener("click", () => closeProjectDialog());
  els.dialogFooter.appendChild(closeBtn);

  els.dialog.showModal();
}

/* ==========================================================================
   Filtering & Initialization
   ========================================================================== */

function matchesFilters(project) {
  if (state.category !== "all" && project.category !== state.category) {
    return false;
  }

  if (state.availability === "live" && !project.liveUrl) return false;
  if (state.availability === "admin" && !project.hasAdmin) return false;
  if (state.availability === "complex" && !project.isComplex) return false;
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
    const count =
      cat.id === "all"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === cat.id).length;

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
  els.featuredGrid.replaceChildren(...featured.map((p) => renderCard(p, { featured: true, animateReveal: false })));
}

function renderProjectArchive() {
  const filtered = PROJECTS.filter(matchesFilters);
  els.projectsGrid.replaceChildren(
    ...filtered.map((p) => renderCard(p, { featured: false, animateReveal: true }))
  );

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
});

els.copyEmail.addEventListener("click", async () => {
  const email = els.copyEmail.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    els.copyStatus.textContent = `Copied ${email} to clipboard.`;
  } catch {
    els.copyStatus.textContent = `Email: ${email}`;
  }
});

renderFeatured();
renderCategoryPills();
renderProjectArchive();
