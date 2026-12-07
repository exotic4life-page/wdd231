export function setupModal(dialogId = 'opportunity-modal') {
    const dialog = document.getElementById(dialogId);
    if (!dialog) {
        return { open: () => {} };
    }

    const titleEl = dialog.querySelector('[data-modal-title]');
    const metaEl = dialog.querySelector('[data-modal-meta]');
    const summaryEl = dialog.querySelector('[data-modal-summary]');
    const closeBtn = dialog.querySelector('[data-modal-close]');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => dialog.close());
    }

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    function open(item) {
        if (titleEl) titleEl.textContent = item.name;
        if (metaEl) {
            metaEl.textContent = `${item.category} • ${item.neighborhood} • ${item.schedule} • ${item.cost}`;
        }
        if (summaryEl) summaryEl.textContent = item.summary;
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        }
    }

    return { open };
}