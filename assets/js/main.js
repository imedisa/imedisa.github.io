const fallbackPortfolio = {
  entries: [
    {
      id: "rabinhood-fintech",
      kind: "case-study",
      title: "Rabinhood Fintech Platform",
      kicker: "Fintech product design",
      summary: "Simplifying complex financial interactions through clearer flows, a scalable UI system, and close design-to-engineering collaboration.",
      link: "https://example.com/",
      publishedAt: "2026-12-11T12:00:00.000Z",
      tags: ["Product design", "Design system", "Prototyping"],
      role: "Sole Product Designer",
      timeline: "2025 — Present",
      challenge: "Create a coherent and trustworthy product experience across complex financial interactions while supporting a growing fintech platform.",
      approach: "Owned the flow from early structure to interactive prototype and interface implementation. Customized the component library, clarified hierarchy, and used color intentionally to support user confidence.",
      outcome: "Established a more scalable interface foundation and a clearer design-to-engineering workflow. Detailed screens and project outcomes can be added here as the case study is published.",
      accent: "#5d5af2"
    },
    {
      id: "fanoos-magazine",
      kind: "case-study",
      title: "Fanoos Magazine",
      kicker: "Editorial & visual direction",
      summary: "A cohesive editorial system spanning cover design, layout, typography, and team-wide visual direction.",
      link: "https://example.com/",
      publishedAt: "2025-01-01T12:00:00.000Z",
      tags: ["Art direction", "Editorial", "Typography"],
      role: "Graphic Design Team Lead",
      timeline: "2024 — 2025",
      challenge: "Give a student magazine a consistent visual voice while coordinating multiple contributors and issue-level design needs.",
      approach: "Led the graphic design team, shaped the editorial layout and covers, set typography direction, and reviewed visual work across issues.",
      outcome: "Created a repeatable visual direction for the publication and a clearer standard for collaborative design production.",
      accent: "#ff6a4d"
    },
    {
      id: "daneshyaad",
      kind: "work",
      title: "Daneshyaad",
      kicker: "Interface implementation",
      summary: "Responsive interface work for a comprehensive e-learning platform, drawing on a strong design-to-code foundation.",
      cover: "assets/img/daneshyaad-cover.webp",
      link: "https://daneshyaad.com/",
      publishedAt: "2024-07-01T12:00:00.000Z",
      tags: ["UI implementation", "Responsive", "Web"],
      accent: "#5268e8"
    },
    {
      id: "sabzinoo",
      kind: "work",
      title: "Sabzinoo",
      kicker: "Web interface",
      summary: "A responsive web experience from Medisa’s earlier front-end and UI implementation practice.",
      cover: "assets/img/sabzinoo-cover.webp",
      link: "https://imedisa.github.io/sabzino/",
      publishedAt: "2023-08-01T12:00:00.000Z",
      tags: ["UI design", "Front-end", "Web"],
      accent: "#8f5de7"
    }
  ]
};

const state = { entries: [] };
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function safeUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Undated";
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(date);
}

function initials(title = "") {
  return title.trim().charAt(0).toUpperCase() || "M";
}

function addTags(container, tags = []) {
  const list = makeElement("ul", "tag-list");
  tags.filter(Boolean).slice(0, 5).forEach((tag) => list.append(makeElement("li", "", tag)));
  container.append(list);
}

function addCover(container, entry, fallbackClass = "project-card__fallback") {
  if (entry.cover) {
    const image = new Image();
    image.src = entry.cover;
    image.alt = `${entry.title} cover`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.remove();
      const fallback = makeElement("div", fallbackClass);
      fallback.append(makeElement("span", "", initials(entry.title)));
      container.prepend(fallback);
    });
    container.append(image);
  } else {
    const fallback = makeElement("div", fallbackClass);
    fallback.append(makeElement("span", "", initials(entry.title)));
    container.append(fallback);
  }
}

function renderWork(entries) {
  const grid = $("#work-grid");
  grid.replaceChildren();
  if (!entries.length) {
    grid.append(makeElement("p", "content-loading", "New work is being prepared. Check back soon."));
    return;
  }

  entries.forEach((entry, index) => {
    const article = makeElement("article", "project-card reveal");
    const media = makeElement("div", "project-card__media");
    media.style.setProperty("--project-color", entry.accent || "#5d5af2");
    addCover(media, entry);
    media.append(makeElement("span", "project-card__number", String(index + 1).padStart(2, "0")));

    const content = makeElement("div", "project-card__content");
    const meta = makeElement("div", "project-card__meta");
    meta.append(makeElement("span", "", entry.kicker || "Selected work"));
    const time = makeElement("time", "", formatDate(entry.publishedAt));
    if (entry.publishedAt) time.dateTime = entry.publishedAt;
    meta.append(time);
    content.append(meta, makeElement("h3", "", entry.title), makeElement("p", "", entry.summary || ""));
    addTags(content, entry.tags);

    const link = safeUrl(entry.link);
    if (link) {
      const anchor = makeElement("a", "project-card__link", "View project ");
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      const icon = makeElement("i", "bx bx-link-external");
      icon.setAttribute("aria-hidden", "true");
      anchor.append(icon);
      content.append(anchor);
    }
    article.append(media, content);
    grid.append(article);
  });
}

function renderCaseStudies(entries) {
  const grid = $("#case-grid");
  grid.replaceChildren();
  if (!entries.length) {
    grid.append(makeElement("p", "content-loading", "The first case study is being prepared."));
    return;
  }

  entries.forEach((entry) => {
    const card = makeElement("article", "case-card reveal");
    card.dataset.entryId = entry.id;
    card.id = `case-${entry.id}`;

    const openButton = makeElement("button", "case-card__open");
    openButton.type = "button";
    openButton.setAttribute("aria-label", `Open case study: ${entry.title}`);
    openButton.addEventListener("click", () => openCaseStudy(entry));

    const cover = makeElement("div", "case-card__cover");
    cover.style.setProperty("--project-color", entry.accent || "#5d5af2");
    if (entry.cover) {
      const image = new Image();
      image.src = entry.cover;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      cover.append(image);
    }

    const top = makeElement("div", "case-card__top");
    const caseIcon = makeElement("span", "case-card__arrow");
    const caseIconGlyph = makeElement("i", "bx bx-book-open");
    caseIconGlyph.setAttribute("aria-hidden", "true");
    caseIcon.append(caseIconGlyph);
    top.append(makeElement("span", "case-card__type", entry.kicker || "Case study"), caseIcon);
    const body = makeElement("div", "case-card__body");
    body.append(makeElement("h3", "", entry.title), makeElement("p", "", entry.summary || ""));
    addTags(body, entry.tags);
    const projectUrl = safeUrl(entry.link);
    if (projectUrl) {
      const externalLink = makeElement("a", "case-card__external", "View project");
      externalLink.href = projectUrl;
      externalLink.target = "_blank";
      externalLink.rel = "noreferrer";
      externalLink.setAttribute("aria-label", `Open external project: ${entry.title}`);
      const externalIcon = makeElement("i", "bx bx-link-external");
      externalIcon.setAttribute("aria-hidden", "true");
      externalLink.append(externalIcon);
      body.append(externalLink);
    }
    card.append(openButton, cover, top, body);
    grid.append(card);
  });
}

function setDialogText(id, value, fallback = "To be added") {
  $(id).textContent = value || fallback;
}

function openCaseStudy(entry, updateHash = true) {
  const dialog = $("#case-dialog");
  const cover = $("#case-dialog-cover");
  cover.style.backgroundColor = entry.accent || "#5d5af2";
  cover.style.backgroundImage = "";
  if (entry.cover) cover.style.backgroundImage = `linear-gradient(rgba(23,23,20,.08), rgba(23,23,20,.18)), url("${String(entry.cover).replace(/["\\]/g, "")}")`;

  setDialogText("#case-dialog-kicker", entry.kicker, "Case study");
  setDialogText("#case-dialog-title", entry.title, "Untitled case study");
  setDialogText("#case-dialog-summary", entry.summary, "Details will be published soon.");
  setDialogText("#case-dialog-role", entry.role);
  setDialogText("#case-dialog-timeline", entry.timeline || formatDate(entry.publishedAt));
  setDialogText("#case-dialog-challenge", entry.challenge);
  setDialogText("#case-dialog-approach", entry.approach);
  setDialogText("#case-dialog-outcome", entry.outcome);

  const link = $("#case-dialog-link");
  const href = safeUrl(entry.link);
  link.hidden = !href;
  if (href) link.href = href;
  if (updateHash) history.replaceState(null, "", `#case-${entry.id}`);
  if (!dialog.open) dialog.showModal();
}

function openCaseStudyFromHash() {
  if (!window.location.hash.startsWith("#case-")) return;
  const entryId = decodeURIComponent(window.location.hash.slice(6));
  const entry = state.entries.find((item) => item.id === entryId && item.kind === "case-study");
  if (entry) openCaseStudy(entry, false);
}

async function loadPortfolio() {
  try {
    const response = await fetch(`content/portfolio.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Portfolio data returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.entries)) throw new Error("Portfolio entries are missing");
    state.entries = data.entries;
  } catch (error) {
    console.warn("Using embedded portfolio content:", error);
    state.entries = fallbackPortfolio.entries;
  }

  const sorted = [...state.entries].sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
  renderWork(sorted.filter((entry) => entry.kind === "work"));
  renderCaseStudies(sorted.filter((entry) => entry.kind === "case-study"));
  observeRevealElements();
  openCaseStudyFromHash();
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6%" })
  : null;

const observedRevealElements = new WeakSet();

function observeRevealElements() {
  $$(".reveal").forEach((element, index) => {
    if (observedRevealElements.has(element)) return;
    observedRevealElements.add(element);
    element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 80}ms`);
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("is-visible");
  });
}

function setupNavigation() {
  const header = $("#site-header");
  const toggle = $(".nav__toggle");
  const menu = $("#nav-links");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  };

  toggle.addEventListener("click", () => {
    const opening = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(opening));
    menu.classList.toggle("is-open", opening);
    document.body.classList.toggle("nav-open", opening);
  });
  $$("a", menu).forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 820) closeMenu(); });

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(".nav__links a").forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    $$("main section[id]").forEach((section) => sectionObserver.observe(section));
  }
}

function setupTheme() {
  const button = $(".theme-toggle");
  const savedTheme = localStorage.getItem("medisa-theme");
  const useDarkTheme = savedTheme ? savedTheme === "dark" : true;
  document.body.classList.toggle("dark-theme", useDarkTheme);

  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem("medisa-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  });
}

function setupDialog() {
  const dialog = $("#case-dialog");
  $(".case-dialog__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (window.location.hash.startsWith("#case-")) history.replaceState(null, "", "#case-studies");
  });
  window.addEventListener("hashchange", openCaseStudyFromHash);
}

document.addEventListener("DOMContentLoaded", () => {
  $("#current-year").textContent = new Date().getFullYear();
  setupNavigation();
  setupTheme();
  setupDialog();
  observeRevealElements();
  loadPortfolio();
});
