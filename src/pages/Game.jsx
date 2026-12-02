import { GameHeader, GameOverPanel, WordChain, WordForm, TopBar, Leaderboard } from "../components";
import { useState } from "react";
import { useGame } from "../hooks/useGame";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { GAME_PALETTE, getTimerColor } from "../utils/timerColors";
import "./Game.css";

export function Game() {
    const {
        chain,
        score,
        wordsCount,
        nextLetter,
        timeLeft,
        status,
        error,
        isValidating,
        submitWord,
        restartGame,
    } = useGame();
    const { entries, lastScoreId } = useLeaderboard(status, score, wordsCount);
    const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
    const timerColor = status === "finished" ? GAME_PALETTE.danger : getTimerColor(timeLeft);

    return (
        <section className="game-page" style={{ "--timer-color": timerColor }}>
            <TopBar status={status} onNewGame={restartGame} onOpenLeaderboard={() => setIsLeaderboardOpen(true)} />
            <main className="game-content">
                <div className="game-layout">
                    <div className="game-board">
                        <GameHeader timeLeft={timeLeft} score={score} wordsCount={wordsCount} nextLetter={nextLetter} status={status} />
                        {status === "finished" ? (
                            <GameOverPanel score={score} wordsCount={wordsCount} onRestart={restartGame} />
                        ) : (
                            <WordForm
                                nextLetter={nextLetter}
                                error={error}
                                isValidating={isValidating}
                                disabled={status === "finished"}
                                resetTrigger={chain.length}
                                onSubmitWord={submitWord}
                            />
                        )}
                    </div>
                </div>
                <WordChain chain={chain} />
            </main>
            <Leaderboard isOpen={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} entries={entries} lastScoreId={lastScoreId} />
        </section>
    );
}

export default Game;