import { Button } from "../Button/Button";
import "./GameOverPanel.css";

export function GameOverPanel({ score, wordsCount, onRestart }) {
    return (
        <section className="game-over-panel" aria-live="polite">
            <div className="game-over-panel__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15 14" />
                </svg>
            </div>
            <p className="game-over-panel__timeout">¡Tiempo agotado!</p>
            <h2 className="game-over-panel__title">Fin de la partida</h2>
            <div className="game-over-panel__badges">
                <div>
                    <span>Puntaje final: <strong>{score} pts</strong></span>
                </div>
                <div>
                    <span>Palabras válidas encadenadas: <strong>{wordsCount}</strong></span>
                </div>
            </div>
            <Button variant="danger" glow onClick={onRestart}>
                <span>Jugar de nuevo</span>
            </Button>
        </section>
    );
}