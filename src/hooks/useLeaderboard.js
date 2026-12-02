import { useEffect, useRef, useState } from "react";
import { getLeaderboard, saveScoreToLeaderboard } from "../services/leaderboardService";

export function useLeaderboard(status, score, wordsCount) {
    const [entries, setEntries] = useState(getLeaderboard);
    const [lastScoreId, setLastScoreId] = useState(null);
    const recordedRef = useRef(false);

    useEffect(() => {
        if (status !== "finished") {
            recordedRef.current = false;
            return;
        }

        if (recordedRef.current || score <= 0) return;
        recordedRef.current = true;

        const { entries: updated, savedEntryId } = saveScoreToLeaderboard({
            score,
            wordsCount,
        });

        setLastScoreId(savedEntryId);
        setEntries(updated);
    }, [status, score, wordsCount]);

    return { entries, lastScoreId };
}