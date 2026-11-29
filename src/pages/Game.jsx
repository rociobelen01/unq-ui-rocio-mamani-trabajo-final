import {
    GameHeader,
    GameOverPanel,
    WordChain,
    WordForm,
} from "../components";
import "./Game.css";
import { useGame } from "../hooks/useGame";
import { getTimerColor } from "../utils/timerColors";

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

    const timerColor = status === "finished" ? "#EF4444" : getTimerColor(timeLeft);

    return (
        <section
            className={`game-page ${status === "finished" ? "is-finished" : ""}`}
            style={{ "--timer-color": timerColor }}
        >
            <div className="game-layout">
                <div className="game-board">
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
                </div>
            </div>
            <WordChain chain={chain} />
        </section>
    );
}

export default Game;