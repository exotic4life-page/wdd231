const VISIT_KEY = "lekki_discover_last_visit";
const MS_PER_DAY = 86400000;

function showVisitMessage() {
  const banner = document.getElementById("visit-message");
  if (!banner) return;

  const now = Date.now();
  const previousVisit = localStorage.getItem(VISIT_KEY);

  if (!previousVisit) {
    banner.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsed = now - Number(previousVisit);

    if (elapsed < MS_PER_DAY) {
      banner.textContent = "Back so soon! Awesome!";
    } else {
      const days = Math.floor(elapsed / MS_PER_DAY);
      const dayWord = days === 1 ? "day" : "days";
      banner.textContent = `You last visited ${days} ${dayWord} ago.`;
    }
  }

  localStorage.setItem(VISIT_KEY, String(now));
}

async function buildDiscoverCards() {
  const grid = document.getElementById("discover-grid");
  const modal = document.getElementById("discover-modal");
  const modalTitle = document.getElementById("modal-spot-title");
  const modalAddress = document.getElementById("modal-spot-address");
  const modalDesc = document.getElementById("modal-spot-description");
  const closeBtn = document.getElementById("close-discover-modal");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.close());

    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    });
  }

  if (!grid) return;

  try {
    const response = await fetch("data/discover.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const spots = await response.json();

    grid.innerHTML = spots
      .map((spot, index) => {
        const heading = spot.name || spot.title;
        const lazyAttr = index >= 2 ? ' loading="lazy"' : "";

        return `
          <article class="discover-card">
            <h2>${heading}</h2>
            <figure>
              <img
                src="${spot.image}"
                alt="${spot.alt || heading}"
                width="300"
                height="200"${lazyAttr}
              >
            </figure>
            <address>${spot.address}</address>
            <p>${spot.description}</p>
            <button
              type="button"
              class="learn-more-btn"
              data-index="${index}"
            >
              Learn More
            </button>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".learn-more-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spot = spots[Number(btn.dataset.index)];
        if (!spot || !modal) return;

        modalTitle.textContent = spot.name || spot.title;
        modalAddress.textContent = spot.address;
        modalDesc.textContent = spot.description;
        modal.showModal();
      });
    });
  } catch (error) {
    console.error("Failed to load discover locations:", error);
    grid.innerHTML = "<p>Unable to load Lekki highlights right now.</p>";
  }
}

showVisitMessage();
buildDiscoverCards();