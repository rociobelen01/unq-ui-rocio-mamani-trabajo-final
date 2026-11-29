import "./GameHeader.css";
import { Timer } from "../Timer/Timer";

export function GameHeader({ timeLeft, score, wordsCount, nextLetter, status }) {
    return (
        <header className="game-header">
            <h1>Palabras Encadenadas</h1>

            <div className="hud">
                <Timer status={status} timeLeft={timeLeft} />
                <span>Puntaje: {score}</span>
                <span>Palabras: {wordsCount}</span>
            </div>

            <div className="hint-bar">
                {status === "idle" && (
                    <p>Ingresá la primera palabra.</p>
                )}
                {status === "playing" && nextLetter && (
                    <p>Debe empezar con la letra: <strong>{nextLetter}</strong></p>
                )}
                {status === "finished" && <p>¡Tiempo agotado!</p>}
            </div>
        </header>
    );
}