import "./Leaderboard.css";

function formatEntryDate(timestamp) {
    const entryDate = new Date(timestamp);
    const today = new Date();

    const isToday =
        entryDate.getDate() === today.getDate() &&
        entryDate.getMonth() === today.getMonth() &&
        entryDate.getFullYear() === today.getFullYear();

    if (isToday) return "Hoy";

    return entryDate.toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "2-digit",
    });
}

export function Leaderboard({ isOpen, onClose, entries, lastScoreId }) {
    if (!isOpen) return null;

    return (
        <div
            className="lb-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lb-modal-title"
            onClick={onClose}
        >
            <div className="lb-modal" onClick={(e) => e.stopPropagation()}>
                <div className="lb-modal__header">
                    <h2 id="lb-modal-title" className="lb-modal__title">
                        <span aria-hidden="true">🏆</span>
                        <span>Top 10 Mejores Puntajes</span>
                    </h2>

                    <button
                        type="button"
                        className="lb-modal__close"
                        onClick={onClose}
                        aria-label="Cerrar ranking"
                    >
                        ✕
                    </button>
                </div>

                {entries.length === 0 ? (
                    <p className="lb-modal__empty">
                        Todavía no hay puntajes registrados. ¡Completá una partida para entrar al ranking!
                    </p>
                ) : (
                    <table className="lb-table">
                        <thead>
                            <tr>
                                <th>Puesto</th>
                                <th>Puntaje</th>
                                <th>Palabras</th>
                                <th>Fecha</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entries.map((entry, index) => {
                                const isHighlighted =
                                    entry.id === lastScoreId || index === 0;
                                return (
                                    <tr
                                        key={entry.id}
                                        className={isHighlighted ? "is-highlighted" : ""}
                                    >
                                        <td className="lb-table__rank">#{index + 1}</td>
                                        <td>{entry.score} pts</td>
                                        <td>
                                            {entry.wordsCount}{" "}
                                            {entry.wordsCount === 1 ? "palabra" : "palabras"}
                                        </td>
                                        <td>{formatEntryDate(entry.timestamp)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}

                <div className="lb-modal__footer">
                    <button
                        type="button"
                        className="lb-modal__footer-btn"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}