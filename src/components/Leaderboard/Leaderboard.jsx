import { Modal } from "../Modal/Modal";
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

export function Leaderboard({ isOpen, onClose, entries }) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} icon="🏆" title="Top 10 Mejores Puntajes">
            {entries.length === 0 ? (
                <p className="lb-empty">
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
                            const isHighlighted = index === 0;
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
        </Modal >
    );
}