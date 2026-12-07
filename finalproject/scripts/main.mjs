import { fetchOpportunities } from './data.mjs';
import { getSavedIds, toggleSavedId, getSavedCategory, saveCategory } from './storage.mjs';
import { setupModal } from './modal.mjs';
import { initNavigation, renderSavedCounter, renderOpportunityCards } from './ui.mjs';

initNavigation();

const savedIdsInitial = getSavedIds();
renderSavedCounter(savedIdsInitial);

const directoryGrid = document.querySelector('[data-directory-grid]');
const featuredGrid = document.querySelector('[data-featured-grid]');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = setupModal('opportunity-modal');

async function start() {
    if (!directoryGrid && !featuredGrid) return;

    try {
        const allItems = await fetchOpportunities('data/opportunities.json');

        if (featuredGrid) {
            const featuredSubset = allItems.slice(0, 3);

            function handleFeaturedSave(id) {
                const nextSaved = toggleSavedId(id);
                renderSavedCounter(nextSaved);
                renderFeatured();
            }

            function renderFeatured() {
                renderOpportunityCards(
                    featuredGrid,
                    featuredSubset,
                    getSavedIds(),
                    (item) => modal.open(item),
                    handleFeaturedSave
                );
            }

            renderFeatured();
        }

        if (directoryGrid) {
            let activeCategory = getSavedCategory();
            let currentSaved = getSavedIds();

            function handleDirectorySave(id) {
                currentSaved = toggleSavedId(id);
                renderSavedCounter(currentSaved);
                applyFilterAndRender();
            }

            function applyFilterAndRender() {
                filterButtons.forEach((btn) => {
                    const isMatch = btn.dataset.category === activeCategory;
                    btn.classList.toggle('active', isMatch);
                    btn.setAttribute('aria-pressed', String(isMatch));
                });

                const filtered =
                    activeCategory === 'All'
                        ? allItems
                        : allItems.filter((item) => item.category === activeCategory);

                renderOpportunityCards(
                    directoryGrid,
                    filtered,
                    currentSaved,
                    (item) => modal.open(item),
                    handleDirectorySave
                );
            }

            filterButtons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    activeCategory = btn.dataset.category;
                    saveCategory(activeCategory);
                    applyFilterAndRender();
                });
            });

            applyFilterAndRender();
        }
    } catch {
        const target = directoryGrid || featuredGrid;
        if (target) {
            target.innerHTML = `<p class="status-message">Unable to load community listings right now. Please refresh or try again shortly.</p>`;
        }
    }
}

start();