const events = [
  {
    id: 1,
    title: "Git & GitHub Hands-On Bootcamp",
    club: "Open Source & Coding Club",
    date: "2026-12-08",
    venue: "CSE Seminar Hall, Block B",
    category: "Workshop"
  },
  {
    id: 2,
    title: "HackNight 24-Hour Buildathon",
    club: "Developer Student Community",
    date: "2026-12-14",
    venue: "Innovation Lab, 2nd Floor",
    category: "Hackathon"
  },
  {
    id: 3,
    title: "Winter Acoustic & Open Mic Night",
    club: "Music & Cultural Society",
    date: "2026-12-18",
    venue: "Main Auditorium",
    category: "Cultural"
  }
];

const eventForm = document.getElementById("event-form");
const eventsGrid = document.getElementById("events-grid");
const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById("filter-category");
const eventCount = document.getElementById("event-count");

function formatDate(dateString) {
  const options = { day: "2-digit", month: "short", year: "numeric" };
  return new Date(dateString + "T00:00:00").toLocaleDateString("en-IN", options);
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderEvents() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = events.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.club.toLowerCase().includes(query) ||
      item.venue.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  eventCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "event" : "events"}`;

  if (filtered.length === 0) {
    eventsGrid.innerHTML = `
      <div class="empty-state">
        <p>No matching events found. Try clearing your search or posting a new event!</p>
      </div>
    `;
    return;
  }

  eventsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="event-card">
        <div class="card-top">
          <span class="badge badge-${escapeHTML(item.category.toLowerCase())}">${escapeHTML(item.category)}</span>
          <button type="button" class="btn-delete" data-id="${item.id}">Delete</button>
        </div>
        <h3 class="card-title">${escapeHTML(item.title)}</h3>
        <p class="card-club">Organized by ${escapeHTML(item.club)}</p>
        <div class="card-meta">
          <span><strong>Date:</strong> ${formatDate(item.date)}</span>
          <span><strong>Venue:</strong> ${escapeHTML(item.venue)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

eventForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newEvent = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    club: document.getElementById("club").value.trim(),
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    venue: document.getElementById("venue").value.trim()
  };

  events.unshift(newEvent);
  eventForm.reset();
  renderEvents();
});

eventsGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-delete")) {
    const id = Number(e.target.dataset.id);
    const index = events.findIndex((item) => item.id === id);
    if (index !== -1) {
      events.splice(index, 1);
      renderEvents();
    }
  }
});

searchInput.addEventListener("input", renderEvents);
filterCategory.addEventListener("change", renderEvents);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchInput.value = "";
    renderEvents();
  }
});

renderEvents();