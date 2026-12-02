import { useState } from "react";
import { Button } from "../Button/Button";
import { GAME_PALETTE } from "../../utils/timerColors"
import "./TopBar.css";

export function TopBar({ status, onNewGame }) {
    const [isRulesOpen, setIsRulesOpen] = useState(false);
    const isPlaying = status === "playing";
    return (
        <>
            <nav className="top-bar" aria-label="Barra superior">
                <span className="top-bar__brand">Palabras Encadenadas</span>
                <div className="top-bar__actions">
                    <button type="button" className="top-bar__help-btn" onClick={() => setIsRulesOpen(true)} aria-label="Ver reglas del juego" title="Reglas del juego">
                        ?
                    </button>
                    <Button variant="primary" glow disabled={!isPlaying} onClick={onNewGame} className="top-bar__new-game-btn">
                        Nueva partida
                    </Button>
                </div>
            </nav>

            {isRulesOpen && (
                <div
                    className="rules-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="rules-modal-title"
                    onClick={() => setIsRulesOpen(false)}
                >
                    <div className="rules-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="rules-modal__header">
                            <h2 id="rules-modal-title">Cómo jugar</h2>
                            <button type="button" className="rules-modal__close" onClick={() => setIsRulesOpen(false)} aria-label="Cerrar reglas">
                                ✕
                            </button>
                        </div>

                        <ul className="rules-modal__list">
                            <li>Ingresá cualquier palabra válida en español para iniciar la cadena.</li>
                            <li>Cada nueva palabra debe empezar con la <strong>última letra</strong> de la anterior.</li>
                            <li>No se pueden repetir palabras ya usadas en la partida.</li>
                            <li>Tenés <strong>15 segundos</strong> por turno: cada acierto reinicia el tiempo y suma <strong>1 punto por letra</strong>.</li>
                        </ul>

                        <Button color={GAME_PALETTE.primary} glow onClick={() => setIsRulesOpen(false)}>
                            Entendido
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}