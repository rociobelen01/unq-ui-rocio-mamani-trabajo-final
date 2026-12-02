const LEADERBOARD_KEY = "palabras_encadenadas_top10";
const MAX_ENTRIES = 10;

export function getLeaderboard() {
    try {
        const saved = localStorage.getItem(LEADERBOARD_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

export function saveScoreToLeaderboard({ score, wordsCount }) {
    const now = Date.now();
    const newEntry = {
        id: `${now}-${score}`,
        score,
        wordsCount,
        timestamp: now,
    };

    const current = getLeaderboard();
    const updated = [...current, newEntry]
        .sort((a, b) => b.score - a.score || b.wordsCount - a.wordsCount)
        .slice(0, MAX_ENTRIES);

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    return { entries: updated, savedEntryId: newEntry.id };
}