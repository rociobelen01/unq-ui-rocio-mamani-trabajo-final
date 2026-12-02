import { GameHeader, GameOverPanel, WordChain, WordForm, TopBar } from "../components";
import { useGame } from "../hooks/useGame";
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

    const timerColor =
        status === "finished" ? GAME_PALETTE.danger : getTimerColor(timeLeft);

    return (
        <section className="game-page" style={{ "--timer-color": timerColor }}>
            <TopBar status={status} onNewGame={restartGame} />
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
        </section>
    );
}

export default Game;