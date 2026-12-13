import { CATEGORIES, PROJECTS } from "./projects.js?v=20261213";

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

function getRenderedScheme() {
  return colorSchemeMeta.content === "dark" ? "dark" : "light";
}

function applyScheme(value) {
  colorSchemeMeta.content = value === "dark" ? "dark" : "light";
}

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

let dialogScrollRaf = 0;
let dialogScrollTimer = 0;

function cancelDialogAutoScroll() {
  if (dialogScrollTimer) {
    clearTimeout(dialogScrollTimer);
    dialogScrollTimer = 0;
  }
  if (dialogScrollRaf) {
    cancelAnimationFrame(dialogScrollRaf);
    dialogScrollRaf = 0;
  }
}

function startDialogAutoScroll() {
  cancelDialogAutoScroll();
  const body = els.dialogBody;
  body.scrollTop = 0;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  dialogScrollTimer = setTimeout(() => {
    const maxScroll = body.scrollHeight - body.clientHeight;
    if (maxScroll <= 0 || !els.dialog.open) return;

    const duration = 2000;
    const startTime = performance.now();
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const step = (now) => {
      if (!els.dialog.open) {
        dialogScrollRaf = 0;
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      body.scrollTop = maxScroll * easeInOut(progress);
      if (progress < 1) {
        dialogScrollRaf = requestAnimationFrame(step);
      } else {
        dialogScrollRaf = 0;
      }
    };

    dialogScrollRaf = requestAnimationFrame(step);
  }, 260);
}

for (const evt of ["wheel", "touchstart", "pointerdown", "keydown"]) {
  els.dialogBody.addEventListener(evt, cancelDialogAutoScroll, { passive: true });
}

els.dialog.addEventListener("close", () => {
  cancelDialogAutoScroll();
  els.dialog.returnValue = "";
});

/* ==========================================================================
   Rendering Cards & Project Modal
   ========================================================================== */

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

  // 1. Visual Preview Region (<img class="card-image">)
  const preview = createEl("img", "card-image");
  preview.src = project.image;
  preview.alt = project.imageAlt ?? `${project.title} preview`;
  preview.width = 1280;
  preview.height = 800;
  preview.decoding = "async";
  preview.loading = featured ? "eager" : "lazy";

  // 2. Header Region (<header>)
  const header = createEl("header", "card-header");
  const metaRow = createEl("div", "card-meta-row");

  if (project.liveUrl) {
    metaRow.appendChild(createEl("span", "pill pill--live", `Live · ${project.host}`));
  }
  if (project.hasAdmin) {
    metaRow.appendChild(createEl("span", "pill pill--admin", "Admin Dashboard"));
  }
  if (project.role) {
    metaRow.appendChild(createEl("span", "pill pill--contrib", project.role));
  }

  const title = createEl("h3", "card-title");
  if (project.liveUrl) {
    const titleLink = createEl("a", "card-link", project.title);
    titleLink.href = project.liveUrl;
    titleLink.target = "_blank";
    titleLink.rel = "noopener noreferrer";
    titleLink.setAttribute("aria-label", `${project.title} — open live app in new tab`);
    title.appendChild(titleLink);
  } else {
    title.textContent = project.title;
  }
  const subtitle = createEl("p", "card-subtitle", project.subtitle);
  header.append(metaRow, title, subtitle);

  // 3. Content Region (<div>)
  const body = createEl("div", "card-body");
  body.appendChild(createEl("p", "card-summary", project.cardHook ?? project.summary));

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

  // 4. Footer Region (<footer>)
  const footer = createEl("footer", "card-footer");

  if (project.liveUrl) {
    const liveLink = createEl("a", "button button--primary button--sm", "Live Preview ↗");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.setAttribute("aria-label", `Live Preview for ${project.title}`);
    footer.appendChild(liveLink);
  }

  if (project.adminUrl) {
    const adminLink = createEl("a", "button button--admin button--sm", "Admin ↗");
    adminLink.href = project.adminUrl;
    adminLink.target = "_blank";
    adminLink.rel = "noopener noreferrer";
    adminLink.setAttribute("aria-label", `Open admin dashboard for ${project.title}`);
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
  inspectBtn.addEventListener("click", () => openProjectDialog(project));
  footer.appendChild(inspectBtn);

  article.append(preview, header, body, footer);
  return article;
}

function openProjectDialog(project) {
  els.dialogCategory.textContent = `${project.categoryLabel} · Updated ${project.updatedAt}`;
  els.dialogTitle.textContent = project.title;

  els.dialogBody.replaceChildren();

  const previewImg = createEl("img", "dialog-preview-image");
  previewImg.src = project.image;
  previewImg.alt = project.imageAlt ?? `${project.title} preview`;
  previewImg.width = 1280;
  previewImg.height = 800;
  previewImg.decoding = "async";
  els.dialogBody.appendChild(previewImg);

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
    const liveBtn = createEl("a", "button button--primary", "Live Preview ↗");
    liveBtn.href = project.liveUrl;
    liveBtn.target = "_blank";
    liveBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(liveBtn);
  }
  if (project.adminUrl) {
    const adminBtn = createEl("a", "button button--admin", "Open Admin Dashboard ↗");
    adminBtn.href = project.adminUrl;
    adminBtn.target = "_blank";
    adminBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(adminBtn);
  }
  if (project.secondaryLiveUrl) {
    const altBtn = createEl("a", "button button--secondary", "Vercel Mirror ↗");
    altBtn.href = project.secondaryLiveUrl;
    altBtn.target = "_blank";
    altBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(altBtn);
  }
  if (project.visibility === "public") {
    const ghBtn = createEl("a", "button button--ghost", "View Public Repo ↗");
    ghBtn.href = project.repoUrl;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    els.dialogFooter.appendChild(ghBtn);
  }

  const closeBtn = createEl("button", "button button--secondary", "Close");
  closeBtn.type = "button";
  closeBtn.addEventListener("click", () => closeProjectDialog());
  els.dialogFooter.appendChild(closeBtn);

  els.dialog.showModal();
  startDialogAutoScroll();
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
