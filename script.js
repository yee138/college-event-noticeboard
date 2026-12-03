// ================= PART A: Base Events & Dynamic Rendering =================
const events = [
  {
    title: "CodeSprint 24-Hour Hackathon",
    club: "Coding & AI Club",
    date: "2026-12-12",
    venue: "Main Seminar Hall",
    category: "Hackathon"
  },
  {
    title: "Full-Stack Web & Git Bootcamp",
    club: "Developer Student Club",
    date: "2026-12-15",
    venue: "CSE Lab 3",
    category: "Workshop"
  },
  {
    title: "Aarohan Inter-Department Cultural Fest",
    club: "Cultural Committee",
    date: "2026-12-20",
    venue: "Open Air Auditorium",
    category: "Cultural"
  }
];

const eventForm = document.getElementById("event-form");
const eventsGrid = document.getElementById("events-grid");
const eventCount = document.getElementById("event-count");
const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById("filter-category");

function formatDate(dateStr) {
  const options = { day: "numeric", month: "short", year: "numeric" };
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", options);
}

function renderEvents(eventList) {
  eventsGrid.innerHTML = "";
  eventCount.textContent = `Showing ${eventList.length} event${eventList.length === 1 ? "" : "s"}`;

  if (eventList.length === 0) {
    eventsGrid.innerHTML = `<div class="empty-state">No matching events found. Try clearing your search or posting a new event!</div>`;
    return;
  }

  eventList.forEach((ev) => {
    const card = document.createElement("article");
    card.className = "event-card";

    card.innerHTML = `
      <div>
        <span class="badge badge-${ev.category}">${ev.category}</span>
        <h3></h3>
        <p class="event-club"></p>
      </div>
      <div class="event-meta">
        <span><strong>Date:</strong> ${formatDate(ev.date)}</span>
        <span><strong>Venue:</strong> <span class="venue-text"></span></span>
      </div>
    `;

    card.querySelector("h3").textContent = ev.title;
    card.querySelector(".event-club").textContent = ev.club;
    card.querySelector(".venue-text").textContent = ev.venue;

    eventsGrid.appendChild(card);
  });
}

eventForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newEvent = {
    title: document.getElementById("title").value.trim(),
    club: document.getElementById("club").value.trim(),
    date: document.getElementById("date").value,
    venue: document.getElementById("venue").value.trim(),
    category: document.getElementById("category").value
  };

  events.unshift(newEvent);
  eventForm.reset();

  if (typeof applyFilters === "function") {
    applyFilters();
  } else {
    renderEvents(events);
  }
});

// Initial render on page load
renderEvents(events);

// ================= PART B: Real-Time Search & Category Filter =================
function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = events.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(query) ||
      ev.club.toLowerCase().includes(query) ||
      ev.venue.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "All" || ev.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderEvents(filtered);
}

searchInput.addEventListener("input", applyFilters);
filterCategory.addEventListener("change", applyFilters);
