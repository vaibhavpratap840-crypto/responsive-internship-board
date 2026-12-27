// Vanilla JavaScript controller for the Responsive Internship Board

const DATA_URL = "data/internships.json";

// Fallback seed data so the page still works if opened directly via file://
const FALLBACK_INTERNSHIPS = [
  {
    "id": "INT-101",
    "title": "Frontend Web Development Intern",
    "company": "KiranPay Labs",
    "domain": "Frontend",
    "location": "Bengaluru, India",
    "workMode": "Hybrid",
    "stipend": "₹18,000 / month",
    "duration": "3 Months",
    "deadline": "2027-01-20",
    "skills": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Accessibility"
    ],
    "description": "Work with the core design-systems team to build responsive checkout components and improve keyboard navigation across merchant dashboards."
  },
  {
    "id": "INT-102",
    "title": "Backend API Engineering Intern",
    "company": "FreightPulse Logistics",
    "domain": "Backend",
    "location": "Remote",
    "workMode": "Remote",
    "stipend": "₹22,000 / month",
    "duration": "6 Months",
    "deadline": "2027-01-25",
    "skills": [
      "Node.js",
      "Express",
      "SQLite",
      "REST APIs"
    ],
    "description": "Help build and document shipment-tracking endpoints, write input validation middleware, and optimize database queries for regional hubs."
  },
  {
    "id": "INT-103",
    "title": "Data Science & Analytics Intern",
    "company": "Verda Botanics",
    "domain": "Data Science",
    "location": "Mumbai, India",
    "workMode": "Hybrid",
    "stipend": "₹20,000 / month",
    "duration": "4 Months",
    "deadline": "2027-01-18",
    "skills": [
      "Python",
      "Pandas",
      "scikit-learn",
      "SQL"
    ],
    "description": "Analyze customer retention cohorts, clean transactional datasets, and present weekly churn insights to the growth and CRM teams."
  },
  {
    "id": "INT-104",
    "title": "UI/UX Design Intern",
    "company": "NavaHealth Digital",
    "domain": "Design",
    "location": "Remote",
    "workMode": "Remote",
    "stipend": "₹15,000 / month",
    "duration": "3 Months",
    "deadline": "2027-01-30",
    "skills": [
      "Figma",
      "Wireframing",
      "WCAG AA",
      "Prototyping"
    ],
    "description": "Design mobile-first appointment booking flows, conduct quick usability tests with patients, and maintain accessible color contrast tokens."
  },
  {
    "id": "INT-105",
    "title": "Cloud & DevOps Intern",
    "company": "StackGrid Systems",
    "domain": "DevOps",
    "location": "Hyderabad, India",
    "workMode": "On-site",
    "stipend": "₹25,000 / month",
    "duration": "6 Months",
    "deadline": "2027-02-05",
    "skills": [
      "Linux",
      "Docker",
      "GitHub Actions",
      "Bash"
    ],
    "description": "Assist with CI/CD pipeline automation, monitor staging container health, and document deployment runbooks for internal services."
  },
  {
    "id": "INT-106",
    "title": "Full-Stack JavaScript Intern",
    "company": "CampusBridge EduTech",
    "domain": "Full-Stack",
    "location": "Noida, India",
    "workMode": "Hybrid",
    "stipend": "₹16,000 / month",
    "duration": "4 Months",
    "deadline": "2027-01-28",
    "skills": [
      "JavaScript",
      "HTML/CSS",
      "Node.js",
      "PostgreSQL"
    ],
    "description": "Maintain student portal pages, build accessible form workflows, and connect frontend dashboards to REST endpoints."
  },
  {
    "id": "INT-107",
    "title": "Machine Learning Operations Intern",
    "company": "AetherSense IoT",
    "domain": "Data Science",
    "location": "Pune, India",
    "workMode": "On-site",
    "stipend": "₹24,000 / month",
    "duration": "6 Months",
    "deadline": "2027-02-10",
    "skills": [
      "Python",
      "NumPy",
      "FastAPI",
      "Model Evaluation"
    ],
    "description": "Build automated evaluation scripts for sensor anomaly models and package lightweight inference endpoints for edge devices."
  },
  {
    "id": "INT-108",
    "title": "Junior Accessibility & QA Intern",
    "company": "CivicFlow Tech",
    "domain": "Frontend",
    "location": "Remote",
    "workMode": "Remote",
    "stipend": "₹14,000 / month",
    "duration": "3 Months",
    "deadline": "2027-01-22",
    "skills": [
      "Semantic HTML",
      "ARIA",
      "Keyboard Testing",
      "CSS"
    ],
    "description": "Audit public-sector web portals for keyboard navigation, screen-reader labels, and responsive layout issues across mobile and tablet devices."
  },
  {
    "id": "INT-109",
    "title": "API Security & Testing Intern",
    "company": "VaultLine FinTech",
    "domain": "Backend",
    "location": "Bengaluru, India",
    "workMode": "Hybrid",
    "stipend": "₹26,000 / month",
    "duration": "6 Months",
    "deadline": "2027-02-12",
    "skills": [
      "Express",
      "Jest",
      "SQL",
      "HTTP Security"
    ],
    "description": "Write integration tests for payment APIs, verify rate-limiting rules, and ensure parameterized queries prevent injection bugs."
  }
];

const state = {
  internships: [],
  search: "",
  domain: "all",
  workMode: "all",
  showSavedOnly: false,
  savedIds: new Set(JSON.parse(localStorage.getItem("savedInternships") || "[]")),
  activeModalId: null,
  lastFocusedElement: null
};

// DOM references
const searchInput = document.getElementById("search-input");
const domainSelect = document.getElementById("domain-select");
const modeSelect = document.getElementById("mode-select");
const clearFiltersBtn = document.getElementById("clear-filters-btn");
const savedToggleBtn = document.getElementById("saved-toggle-btn");
const savedCountEl = document.getElementById("saved-count");
const resultsStatus = document.getElementById("results-status");
const simulateErrorBtn = document.getElementById("simulate-error-btn");

const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const errorMessageEl = document.getElementById("error-message");
const retryBtn = document.getElementById("retry-btn");
const emptyState = document.getElementById("empty-state");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const cardsGrid = document.getElementById("cards-grid");

// Modal references
const detailModal = document.getElementById("detail-modal");
const modalCard = detailModal.querySelector(".modal-card");
const closeModalBtn = document.getElementById("close-modal-btn");
const closeModalFooterBtn = document.getElementById("modal-close-footer-btn");
const modalSaveBtn = document.getElementById("modal-save-btn");

function updateSavedCount() {
  savedCountEl.textContent = String(state.savedIds.size);
  localStorage.setItem("savedInternships", JSON.stringify([...state.savedIds]));
}

function setViewState(view) {
  loadingState.hidden = view !== "loading";
  errorState.hidden = view !== "error";
  emptyState.hidden = view !== "empty";
  cardsGrid.hidden = view !== "ready";
}

async function loadInternships(forceError = false) {
  setViewState("loading");
  resultsStatus.textContent = "Loading internships...";

  try {
    if (forceError) {
      throw new Error("Simulated network timeout while loading internship records.");
    }

    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Invalid data format: expected an array of internship records.");
    }
    state.internships = data;
    renderBoard();
  } catch (err) {
    // If opened locally via file:// without a local server, fall back gracefully unless error was simulated
    if (!forceError && window.location.protocol === "file:") {
      state.internships = FALLBACK_INTERNSHIPS;
      renderBoard();
      return;
    }
    errorMessageEl.textContent = err.message || "Unable to load internship records.";
    resultsStatus.textContent = "Error loading internships.";
    setViewState("error");
  }
}

function getFilteredInternships() {
  const query = state.search.trim().toLowerCase();

  return state.internships.filter((item) => {
    if (state.showSavedOnly && !state.savedIds.has(item.id)) return false;
    if (state.domain !== "all" && item.domain !== state.domain) return false;
    if (state.workMode !== "all" && item.workMode !== state.workMode) return false;

    if (query) {
      const haystack = [
        item.title,
        item.company,
        item.domain,
        item.location,
        item.workMode,
        ...(item.skills || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}

function createCardElement(item) {
  const isSaved = state.savedIds.has(item.id);

  const article = document.createElement("article");
  article.className = "card";
  article.setAttribute("aria-label", `${item.title} at ${item.company}`);

  const skillsHtml = (item.skills || [])
    .map((skill) => `<li>${escapeHtml(skill)}</li>`)
    .join("");

  article.innerHTML = `
    <div class="card-top">
      <span class="badge">${escapeHtml(item.domain)}</span>
      <span class="mode-tag">${escapeHtml(item.workMode)}</span>
    </div>
    <div>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="company-line">${escapeHtml(item.company)} &middot; ${escapeHtml(item.location)}</p>
    </div>
    <div class="meta-row">
      <span><strong>Stipend:</strong> ${escapeHtml(item.stipend)}</span>
      <span><strong>Duration:</strong> ${escapeHtml(item.duration)}</span>
    </div>
    <ul class="skills-list" aria-label="Required skills">${skillsHtml}</ul>
    <div class="card-actions">
      <button type="button" class="btn btn-primary view-details-btn" data-id="${item.id}">
        View Details
      </button>
      <button
        type="button"
        class="btn btn-outline save-card-btn"
        data-id="${item.id}"
        aria-pressed="${isSaved}"
      >
        ${isSaved ? "Saved" : "Save"}
      </button>
    </div>
  `;

  return article;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderBoard() {
  const filtered = getFilteredInternships();
  cardsGrid.innerHTML = "";

  if (filtered.length === 0) {
    resultsStatus.textContent = "Showing 0 internships.";
    setViewState("empty");
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.forEach((item) => fragment.appendChild(createCardElement(item)));
  cardsGrid.appendChild(fragment);

  const label = filtered.length === 1 ? "internship" : "internships";
  resultsStatus.textContent = `Showing ${filtered.length} of ${state.internships.length} ${label}.`;
  setViewState("ready");
}

function toggleSave(id) {
  if (state.savedIds.has(id)) {
    state.savedIds.delete(id);
  } else {
    state.savedIds.add(id);
  }
  updateSavedCount();
  renderBoard();

  if (state.activeModalId === id) {
    const isSaved = state.savedIds.has(id);
    modalSaveBtn.textContent = isSaved ? "Saved" : "Save";
    modalSaveBtn.setAttribute("aria-pressed", String(isSaved));
  }
}

function openModal(id, triggerEl) {
  const item = state.internships.find((x) => x.id === id);
  if (!item) return;

  state.activeModalId = id;
  state.lastFocusedElement = triggerEl || document.activeElement;

  document.getElementById("modal-domain").textContent = item.domain;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-company").textContent = item.company;
  document.getElementById("modal-location").textContent = item.location;
  document.getElementById("modal-mode").textContent = item.workMode;
  document.getElementById("modal-stipend").textContent = item.stipend;
  document.getElementById("modal-duration").textContent = item.duration;
  document.getElementById("modal-deadline").textContent = item.deadline;
  document.getElementById("modal-description").textContent = item.description;

  const skillsUl = document.getElementById("modal-skills");
  skillsUl.innerHTML = (item.skills || [])
    .map((s) => `<li>${escapeHtml(s)}</li>`)
    .join("");

  const isSaved = state.savedIds.has(id);
  modalSaveBtn.textContent = isSaved ? "Saved" : "Save";
  modalSaveBtn.setAttribute("aria-pressed", String(isSaved));

  detailModal.hidden = false;
  modalCard.focus();
}

function closeModal() {
  detailModal.hidden = true;
  state.activeModalId = null;
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function resetFilters() {
  state.search = "";
  state.domain = "all";
  state.workMode = "all";
  state.showSavedOnly = false;
  searchInput.value = "";
  domainSelect.value = "all";
  modeSelect.value = "all";
  savedToggleBtn.setAttribute("aria-pressed", "false");
  renderBoard();
}

// Event Listeners
searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderBoard();
});

domainSelect.addEventListener("change", (e) => {
  state.domain = e.target.value;
  renderBoard();
});

modeSelect.addEventListener("change", (e) => {
  state.workMode = e.target.value;
  renderBoard();
});

clearFiltersBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);

savedToggleBtn.addEventListener("click", () => {
  state.showSavedOnly = !state.showSavedOnly;
  savedToggleBtn.setAttribute("aria-pressed", String(state.showSavedOnly));
  renderBoard();
});

simulateErrorBtn.addEventListener("click", () => loadInternships(true));
retryBtn.addEventListener("click", () => loadInternships(false));

cardsGrid.addEventListener("click", (e) => {
  const detailsBtn = e.target.closest(".view-details-btn");
  if (detailsBtn) {
    openModal(detailsBtn.dataset.id, detailsBtn);
    return;
  }

  const saveBtn = e.target.closest(".save-card-btn");
  if (saveBtn) {
    toggleSave(saveBtn.dataset.id);
  }
});

modalSaveBtn.addEventListener("click", () => {
  if (state.activeModalId) toggleSave(state.activeModalId);
});

closeModalBtn.addEventListener("click", closeModal);
closeModalFooterBtn.addEventListener("click", closeModal);

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailModal.hidden) {
    closeModal();
  }
});

// Initial Boot
updateSavedCount();
loadInternships();
