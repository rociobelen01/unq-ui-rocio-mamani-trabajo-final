export const TIMER_COLORS = [
    "#EF4444",
    "#F97316",
    "#EAB308",
    "#84CC16",
    "#10B981",
];

export function getTimerColor(timeLeft) {
    if (timeLeft <= 0) return TIMER_COLORS[0];
    const index = Math.min(Math.floor((timeLeft - 1) / 3), 4);
    return TIMER_COLORS[index];
}