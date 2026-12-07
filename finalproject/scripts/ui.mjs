export function initNavigation() {
    const toggleBtn = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.site-nav');

    if (toggleBtn && nav) {
        toggleBtn.addEventListener('click', () => {
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
            nav.classList.toggle('open');
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.site-nav a');
    navLinks.forEach((link) => {
        const hrefPage = link.getAttribute('href');
        if (hrefPage === currentPage) {
            link.setAttribute('aria-current', 'page');
            link.classList.add('active');
        }
    });
}

export function renderSavedCounter(savedIds) {
    const badge = document.querySelector('[data-saved-count]');
    if (badge) {
        badge.textContent = `Saved Hubs: ${savedIds.length}`;
    }
}

export function renderOpportunityCards(container, items, savedIds, onInspect, onToggleSave) {
    if (!container) return;

    if (!items.length) {
        container.innerHTML = `<p class="status-message">No opportunities match this filter right now.</p>`;
        return;
    }

    const savedSet = new Set(savedIds);
    container.innerHTML = items
        .map((item) => {
            const isSaved = savedSet.has(item.id);
            return `
                <article class="opp-card">
                    <h3>${item.name}</h3>
                    <ul class="opp-meta">
                        <li><strong>Type:</strong> ${item.category}</li>
                        <li><strong>Area:</strong> ${item.neighborhood}</li>
                        <li><strong>When:</strong> ${item.schedule}</li>
                        <li><strong>Access:</strong> ${item.cost}</li>
                    </ul>
                    <p>${item.summary}</p>
                    <div class="opp-actions">
                        <button type="button" class="btn" data-inspect-id="${item.id}">Details</button>
                        <button type="button" class="btn btn-outline" data-save-id="${item.id}" aria-pressed="${isSaved}">
                            ${isSaved ? 'Saved' : 'Save'}
                        </button>
                    </div>
                </article>
            `;
        })
        .join('');

    container.querySelectorAll('[data-inspect-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const match = items.find((entry) => entry.id === btn.dataset.inspectId);
            if (match && onInspect) onInspect(match);
        });
    });

    container.querySelectorAll('[data-save-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (onToggleSave) onToggleSave(btn.dataset.saveId);
        });
    });
}