export const TURN_DURATION = 15;

const normalizeChar = (char) =>
    char
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

export const canChainWords = (previousWord, nextWord) => {
    if (!previousWord || !nextWord) {
        return true;
    }

    const lastLetter = normalizeChar(previousWord.trim().slice(-1));
    const firstLetter = normalizeChar(nextWord.trim().slice(0, 1));

    return lastLetter === firstLetter;
};

export const getRequiredLetter = (lastWord) => {
    if (!lastWord) return null;
    return normalizeChar(lastWord.trim().slice(-1)).toUpperCase();
};

export const calculateScore = (words) =>
    words.reduce((total, word) => total + [...word.trim()].length, 0);