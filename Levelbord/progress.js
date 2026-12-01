async function getHighestCompletedLevel() {
    try {
        const response = await fetch('/api/progress', { credentials: 'include' });
        if (!response.ok) return 0;
        const data = await response.json();
        return data.highestCompletedLevel;
    } catch (error) {
        console.error('Could not load progress:', error);
        return 0;
    }
}

async function completeLevel(levelNumber) {
    const response = await fetch('/api/progress/complete', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level: levelNumber })
    });
    if (!response.ok) {
        throw new Error('Could not save progress');
    }
    const data = await response.json();
    return data.highestCompletedLevel;
}
