import { GAME_PALETTE } from "../../utils/timerColors";
import "./Button.css";

export function Button({
    children,
    variant = "primary",
    color,
    glow = false,
    type = "button",
    className = "",
    style,
    ...props
}) {
    const resolvedColor =
        color ||
        (variant === "danger" ? GAME_PALETTE.danger : GAME_PALETTE.primary);

    return (
        <button
            type={type}
            className={`ui-btn ui-btn--${variant} ${glow ? "ui-btn--glow" : ""} ${className}`}
            style={{ "--btn-color": resolvedColor, ...style }}
            {...props}
        >
            {children}
        </button>
    );
}