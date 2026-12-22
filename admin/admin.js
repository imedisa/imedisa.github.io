const REPOSITORY = {
  owner: "imedisa",
  name: "imedisa.github.io",
  branch: "main",
  contentPath: "content/portfolio.json",
  mediaDirectory: "assets/uploads"
};

const TOKEN_KEY = "medisa-portfolio-github-token";
const state = {
  entries: [],
  connected: false,
  editingId: "",
  pendingDeleteId: "",
  previewUrl: ""
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const tokenInput = $("#github-token");
const connectButton = $("#connect-button");
const connectionStatus = $("#connection-status");
const publishButton = $("#publish-button");
const publishStatus = $("#publish-status");
const form = $("#entry-form");
const deleteDialog = $("#delete-dialog");

function setStatus(element, message, type = "") {
  element.textContent = message;
  element.classList.remove("is-ok", "is-error");
  if (type) element.classList.add(`is-${type}`);
}

function setBusy(isBusy, message = "") {
  document.body.classList.toggle("is-busy", isBusy);
  connectButton.disabled = isBusy;
  publishButton.disabled = isBusy || !state.connected;
  if (message) setStatus(publishStatus, message);
}

function getToken() {
  return tokenInput.value.trim();
}

function apiUrl(path) {
  return `https://api.github.com/${path}`;
}

async function githubRequest(path, options = {}) {
  const token = getToken();
  if (!token) throw new Error("Enter a GitHub token first.");

  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {})
    }
  });

  const body = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = body?.message || `GitHub returned ${response.status}`;
    throw new Error(message);
  }
  return body;
}

function decodeGithubText(content = "") {
  const binary = atob(content.replace(/\s/g, ""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, Math.min(index + chunkSize, bytes.length)));
  }
  return btoa(binary);
}

function textToBase64(text) {
  return bytesToBase64(new TextEncoder().encode(text));
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("The cover image could not be read."));
    reader.readAsDataURL(file);
  });
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60) || `entry-${Date.now()}`;
}

function localDateTimeValue(date = new Date()) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

function formatEntryDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Undated";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

async function loadLocalContent() {
  try {
    const response = await fetch(`../content/portfolio.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Portfolio content is unavailable.");
    const data = await response.json();
    state.entries = Array.isArray(data.entries) ? data.entries : [];
    renderEntryList();
  } catch (error) {
    setStatus(publishStatus, error.message, "error");
  }
}

async function loadGithubContent() {
  const file = await githubRequest(`repos/${REPOSITORY.owner}/${REPOSITORY.name}/contents/${REPOSITORY.contentPath}?ref=${REPOSITORY.branch}`);
  const data = JSON.parse(decodeGithubText(file.content));
  state.entries = Array.isArray(data.entries) ? data.entries : [];
  renderEntryList();
  return { file, data };
}

async function connect() {
  if (!getToken()) {
    setStatus(connectionStatus, "Paste a fine-grained token to continue.", "error");
    return;
  }

  setBusy(true);
  connectButton.textContent = "Connectingâ€¦";
  setStatus(connectionStatus, "Checking repository accessâ€¦");
  try {
    const repository = await githubRequest(`repos/${REPOSITORY.owner}/${REPOSITORY.name}`);
    await loadGithubContent();
    state.connected = true;
    sessionStorage.setItem(TOKEN_KEY, getToken());
    publishButton.disabled = false;
    const permission = repository.permissions?.push ? "write access confirmed" : "connected; write access will be checked on publish";
    setStatus(connectionStatus, `${repository.full_name}: ${permission}.`, "ok");
    setStatus(publishStatus, "Ready to publish.", "ok");
  } catch (error) {
    state.connected = false;
    publishButton.disabled = true;
    setStatus(connectionStatus, `Connection failed: ${error.message}`, "error");
  } finally {
    connectButton.textContent = "Connect to GitHub";
    setBusy(false);
  }
}

function disconnect() {
  sessionStorage.removeItem(TOKEN_KEY);
  tokenInput.value = "";
  state.connected = false;
  publishButton.disabled = true;
  setStatus(connectionStatus, "Disconnected. The token was cleared from this tab.");
  setStatus(publishStatus, "Connect to GitHub before publishing.");
}

function createEntryListItem(entry) {
  const row = document.createElement("div");
  row.className = "entry-row";

  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = `entry-item${state.editingId === entry.id ? " is-active" : ""}`;
  edit.addEventListener("click", () => populateForm(entry));

  const cover = document.createElement("span");
  cover.className = "entry-item__cover";
  cover.style.setProperty("--item-accent", entry.accent || "#5d5af2");
  if (entry.cover) {
    const image = new Image();
    image.src = `../${entry.cover}`;
    image.alt = "";
    image.addEventListener("error", () => {
      image.remove();
      cover.textContent = entry.title?.charAt(0) || "M";
    });
    cover.append(image);
  } else {
    cover.textContent = entry.title?.charAt(0) || "M";
  }

  const copy = document.createElement("span");
  copy.className = "entry-item__copy";
  const title = document.createElement("strong");
  title.textContent = entry.title || "Untitled";
  const meta = document.createElement("span");
  meta.textContent = `${entry.kind === "case-study" ? "Case study" : "Work"} Â· ${formatEntryDate(entry.publishedAt)}`;
  copy.append(title, meta);
  edit.append(cover, copy, document.createTextNode("â†—"));

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "entry-delete";
  remove.setAttribute("aria-label", `Remove ${entry.title}`);
  remove.title = "Remove entry";
  remove.textContent = "Ã—";
  remove.addEventListener("click", () => askToDelete(entry.id));

  row.append(edit, remove);
  return row;
}

function renderEntryList() {
  const list = $("#entry-list");
  list.replaceChildren();
  if (!state.entries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No entries yet. Select + to create the first one.";
    list.append(empty);
    return;
  }

  [...state.entries]
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0))
    .forEach((entry) => list.append(createEntryListItem(entry)));
}

function updateCoverPreview(source = "") {
  const preview = $("#cover-preview");
  preview.replaceChildren();
  preview.classList.toggle("has-image", Boolean(source));
  if (!source) {
    const message = document.createElement("span");
    message.textContent = "No cover selected";
    preview.append(message);
    return;
  }
  const image = new Image();
  image.src = source;
  image.alt = "Cover preview";
  preview.append(image);
}

function toggleCaseFields() {
  $("#case-fields").hidden = $("#entry-kind").value !== "case-study";
}

function populateForm(entry) {
  state.editingId = entry.id;
  $("#entry-id").value = entry.id || "";
  $("#current-cover").value = entry.cover || "";
  $("#entry-kind").value = entry.kind || "work";
  $("#published-at").value = localDateTimeValue(new Date(entry.publishedAt || Date.now()));
  $("#entry-title").value = entry.title || "";
  $("#entry-kicker").value = entry.kicker || "";
  $("#entry-link").value = entry.link || "";
  $("#entry-summary").value = entry.summary || "";
  $("#entry-tags").value = Array.isArray(entry.tags) ? entry.tags.join(", ") : "";
  $("#entry-accent").value = entry.accent || "#5d5af2";
  $("#entry-role").value = entry.role || "";
  $("#entry-timeline").value = entry.timeline || "";
  $("#entry-challenge").value = entry.challenge || "";
  $("#entry-approach").value = entry.approach || "";
  $("#entry-outcome").value = entry.outcome || "";
  $("#entry-cover").value = "";
  $("#summary-count").textContent = String((entry.summary || "").length);
  $("#editor-title").textContent = "Edit portfolio entry";
  $("#draft-label").textContent = "EDITING";
  toggleCaseFields();
  updateCoverPreview(entry.cover ? `../${entry.cover}` : "");
  renderEntryList();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  form.reset();
  state.editingId = "";
  $("#entry-id").value = "";
  $("#current-cover").value = "";
  $("#published-at").value = localDateTimeValue();
  $("#entry-accent").value = "#5d5af2";
  $("#summary-count").textContent = "0";
  $("#editor-title").textContent = "Add portfolio entry";
  $("#draft-label").textContent = "NEW DRAFT";
  if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
  state.previewUrl = "";
  updateCoverPreview();
  toggleCaseFields();
  renderEntryList();
}

function readFormEntry() {
  const title = $("#entry-title").value.trim();
  const id = $("#entry-id").value || `${slugify(title)}-${Date.now().toString().slice(-6)}`;
  const dateValue = $("#published-at").value;
  return {
    id,
    kind: $("#entry-kind").value,
    title,
    kicker: $("#entry-kicker").value.trim(),
    summary: $("#entry-summary").value.trim(),
    cover: $("#current-cover").value,
    link: $("#entry-link").value.trim(),
    publishedAt: dateValue ? new Date(dateValue).toISOString() : new Date().toISOString(),
    tags: $("#entry-tags").value.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 8),
    role: $("#entry-role").value.trim(),
    timeline: $("#entry-timeline").value.trim(),
    challenge: $("#entry-challenge").value.trim(),
    approach: $("#entry-approach").value.trim(),
    outcome: $("#entry-outcome").value.trim(),
    accent: $("#entry-accent").value || "#5d5af2"
  };
}

function validateCover(file) {
  if (!file) return;
  const allowed = ["image/png", "image/jpeg", "image/webp", "image/gif"];
  if (!allowed.includes(file.type)) throw new Error("Choose a PNG, JPG, WEBP, or GIF cover image.");
  if (file.size > 5 * 1024 * 1024) throw new Error("The cover image must be smaller than 5 MB.");
}

async function uploadCover(file, title) {
  validateCover(file);
  const extension = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${REPOSITORY.mediaDirectory}/${slugify(title)}-${Date.now()}.${extension}`;
  const content = await fileToBase64(file);
  await githubRequest(`repos/${REPOSITORY.owner}/${REPOSITORY.name}/contents/${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: `content: upload cover for ${title}`,
      content,
      branch: REPOSITORY.branch
    })
  });
  return path;
}

async function savePortfolio(entries, message) {
  const current = await githubRequest(`repos/${REPOSITORY.owner}/${REPOSITORY.name}/contents/${REPOSITORY.contentPath}?ref=${REPOSITORY.branch}`);
  const content = `${JSON.stringify({ entries }, null, 2)}\n`;
  await githubRequest(`repos/${REPOSITORY.owner}/${REPOSITORY.name}/contents/${REPOSITORY.contentPath}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      content: textToBase64(content),
      sha: current.sha,
      branch: REPOSITORY.branch
    })
  });
}

async function publishEntry(event) {
  event.preventDefault();
  if (!state.connected) {
    setStatus(publishStatus, "Connect to GitHub before publishing.", "error");
    return;
  }
  if (!form.reportValidity()) return;

  setBusy(true, "Preparing portfolio updateâ€¦");
  try {
    const entry = readFormEntry();
    const coverFile = $("#entry-cover").files[0];
    if (coverFile) {
      setStatus(publishStatus, "Uploading cover image to GitHubâ€¦");
      entry.cover = await uploadCover(coverFile, entry.title);
    }

    const index = state.entries.findIndex((item) => item.id === entry.id);
    const nextEntries = [...state.entries];
    if (index >= 0) nextEntries[index] = entry;
    else nextEntries.push(entry);

    setStatus(publishStatus, "Publishing portfolio contentâ€¦");
    await savePortfolio(nextEntries, `${index >= 0 ? "content: update" : "content: add"} ${entry.title}`);
    state.entries = nextEntries;
    state.editingId = entry.id;
    $("#current-cover").value = entry.cover || "";
    renderEntryList();
    if (entry.cover) updateCoverPreview(state.previewUrl || `../${entry.cover}`);
    setStatus(publishStatus, "Published successfully. GitHub Pages will refresh in a minute or two.", "ok");
  } catch (error) {
    setStatus(publishStatus, `Publish failed: ${error.message}`, "error");
  } finally {
    setBusy(false);
  }
}

function askToDelete(id) {
  if (!state.connected) {
    setStatus(publishStatus, "Connect to GitHub before removing an entry.", "error");
    return;
  }
  state.pendingDeleteId = id;
  deleteDialog.showModal();
}

async function deleteEntry() {
  const entry = state.entries.find((item) => item.id === state.pendingDeleteId);
  if (!entry) return deleteDialog.close();
  deleteDialog.close();
  setBusy(true, `Removing ${entry.title}â€¦`);
  try {
    const nextEntries = state.entries.filter((item) => item.id !== entry.id);
    await savePortfolio(nextEntries, `content: remove ${entry.title}`);
    state.entries = nextEntries;
    if (state.editingId === entry.id) resetForm();
    renderEntryList();
    setStatus(publishStatus, `${entry.title} was removed. Its cover file was kept for safety.`, "ok");
  } catch (error) {
    setStatus(publishStatus, `Remove failed: ${error.message}`, "error");
  } finally {
    state.pendingDeleteId = "";
    setBusy(false);
  }
}

function setupEvents() {
  connectButton.addEventListener("click", connect);
  $("#disconnect-button").addEventListener("click", disconnect);
  $("#new-entry").addEventListener("click", () => {
    resetForm();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#reset-button").addEventListener("click", resetForm);
  $("#entry-kind").addEventListener("change", toggleCaseFields);
  $("#entry-summary").addEventListener("input", (event) => { $("#summary-count").textContent = String(event.target.value.length); });
  $("#entry-cover").addEventListener("change", (event) => {
    const file = event.target.files[0];
    try {
      validateCover(file);
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = file ? URL.createObjectURL(file) : "";
      updateCoverPreview(state.previewUrl || ($("#current-cover").value ? `../${$("#current-cover").value}` : ""));
      setStatus(publishStatus, file ? "Cover ready to upload." : "");
    } catch (error) {
      event.target.value = "";
      updateCoverPreview($("#current-cover").value ? `../${$("#current-cover").value}` : "");
      setStatus(publishStatus, error.message, "error");
    }
  });
  form.addEventListener("submit", publishEntry);
  $("#cancel-delete").addEventListener("click", () => deleteDialog.close());
  $("#confirm-delete").addEventListener("click", deleteEntry);
  deleteDialog.addEventListener("click", (event) => { if (event.target === deleteDialog) deleteDialog.close(); });
}

document.addEventListener("DOMContentLoaded", async () => {
  setupEvents();
  resetForm();
  await loadLocalContent();

  const savedToken = sessionStorage.getItem(TOKEN_KEY);
  if (savedToken) {
    tokenInput.value = savedToken;
    connect();
  }
});

