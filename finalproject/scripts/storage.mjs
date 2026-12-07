const FAVORITES_KEY = 'ltbh_saved_ids';
const FILTER_KEY = 'ltbh_active_category';

export function getSavedIds() {
    try {
        const raw = localStorage.getItem(FAVORITES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function toggleSavedId(id) {
    const current = new Set(getSavedIds());
    if (current.has(id)) {
        current.delete(id);
    } else {
        current.add(id);
    }
    const updated = [...current];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
}

export function getSavedCategory() {
    return localStorage.getItem(FILTER_KEY) || 'All';
}

export function saveCategory(category) {
    localStorage.setItem(FILTER_KEY, category);
}