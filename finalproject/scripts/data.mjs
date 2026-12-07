export async function fetchOpportunities(url = 'data/opportunities.json') {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Network response was not ok (status ${response.status})`);
        }
        const items = await response.json();
        return Array.isArray(items) ? items : [];
    } catch (error) {
        console.error('Failed to load opportunities:', error);
        throw error;
    }
}