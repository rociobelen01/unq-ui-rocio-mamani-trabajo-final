import "./GameOverPanel.css"

export function GameOverPanel({ score, wordsCount, onRestart }) {
    return (
        <section className="game-over">
            <h2>Fin de la partida</h2>
            <p>Puntaje final: {score}</p>
            <p>Palabras válidas encadenadas: {wordsCount}</p>
            <button type="button" onClick={onRestart}>
                Jugar de nuevo
            </button>
        </section>
    );
}