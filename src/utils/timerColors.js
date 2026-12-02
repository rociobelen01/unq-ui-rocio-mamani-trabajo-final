export const TIMER_COLORS = [
    "#EF4444",
    "#F97316",
    "#EAB308",
    "#84CC16",
    "#10B981",
];

export const GAME_PALETTE = {
    primary: TIMER_COLORS[4],
    danger: TIMER_COLORS[0],
    dangerDark: "#C81E1E",
    dangerBorder: "#F05252",
    surface: "#111715",
    bgDark: "#0B0F0E",
};

export function getTimerColor(timeLeft) {
    if (timeLeft <= 0) return TIMER_COLORS[0];
    const index = Math.min(Math.floor((timeLeft - 1) / 3), 4);
    return TIMER_COLORS[index];
}