import "./Timer.css";
import { TURN_DURATION } from "../../utils/gameRules"

const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function Timer({ timeLeft, status }) {
    const safeTime = Math.max(0, Math.min(TURN_DURATION, timeLeft));
    const progress = status === "idle" ? 1 : safeTime / TURN_DURATION;
    const dashOffset = CIRCUMFERENCE * (1 - progress);
    const formattedTime = status === "idle" ? "--:--" : `00:${String(safeTime).padStart(2, "0")}`;
    return (
        <div className="timer-ring-wrapper" aria-label={`Tiempo restante: ${safeTime} segundos`}>
            <svg className="timer-ring" viewBox="0 0 120 120">
                <defs>
                    <filter id="arc-glow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                    </filter>
                </defs>
                <circle
                    className="timer-ring__track"
                    cx="60"
                    cy="60"
                    r={RADIUS}
                />
                <circle
                    className="timer-ring__progress timer-ring__progress--glow"
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                    filter="url(#arc-glow)"
                />
                <circle
                    className="timer-ring__progress"
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                />
            </svg>

            <div className="timer-ring__center">
                <span className="timer-ring__value">{formattedTime}</span>
                <span className="timer-ring__label">
                    {status === "finished" ? "FIN" : `${safeTime}s`}
                </span>
            </div>
        </div>
    );
}
