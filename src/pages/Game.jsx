import {
    GameHeader,
    GameOverPanel,
    WordChain,
    WordForm,
} from "../components";
import "./Game.css";
import { useGame } from "../hooks/useGame";

function getToneClass(status, timeLeft) {
    if (status === "finished") return "tone--finished";
    if (timeLeft <= 4) return "tone--danger";
    if (timeLeft <= 8) return "tone--warn";
    return "tone--ok";
}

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
    const toneClass = getToneClass(status, timeLeft);

    return (
        <section className={`game-page ${toneClass}`}>
            <GameHeader
                timeLeft={timeLeft}
                score={score}
                wordsCount={wordsCount}
                nextLetter={nextLetter}
                status={status}
            />
            {status === "finished" ? (
                <GameOverPanel
                    score={score}
                    wordsCount={wordsCount}
                    onRestart={restartGame}
                />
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

            <WordChain chain={chain} />
        </section>
    );
}

export default Game;