import { useState } from "react";
import { Button } from "../Button/Button";
import { GAME_PALETTE } from "../../utils/timerColors"
import "./TopBar.css";

export function TopBar({ status, onNewGame, onOpenLeaderboard }) {
    const [isRulesOpen, setIsRulesOpen] = useState(false);
    const isPlaying = status === "playing";
    return (
        <>
            <nav className="top-bar" aria-label="Barra superior">
                <span className="top-bar__brand">Palabras Encadenadas</span>
                <div className="top-bar__actions">
                    <button type="button" className="top-bar__icon-btn" onClick={() => setIsRulesOpen(true)} aria-label="Ver reglas del juego" title="Reglas del juego">
                        ?
                    </button>
                    <button type="button" className="top-bar__icon-btn top-bar__top10-btn" onClick={onOpenLeaderboard}>
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                            <path d="M4 22h16" />
                            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                        </svg>
                        <span>Top 10</span>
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