import { useCallback, useEffect, useRef, useState } from "react";
import { validateWord } from "../services/wordService";
import {
    calculateScore,
    canChainWords,
    getRequiredLetter,
    TURN_DURATION,
} from "../utils/gameRules";

const MESSAGES = {
    EMPTY: "Ingresá una palabra.",
    CHAIN: "La palabra no respeta la regla de encadenamiento.",
    REPEATED: "La palabra ya fue utilizada.",
    NOT_FOUND: "La palabra no existe.",
    API_ERROR: "No es posible validar la palabra ingresada.",
};

export function useGame() {
    const [chain, setChain] = useState([]);
    const [timeLeft, setTimeLeft] = useState(TURN_DURATION);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState("");
    const [isValidating, setIsValidating] = useState(false);
    const sessionRef = useRef(0);
    const score = calculateScore(chain);
    const wordsCount = chain.length;
    const lastWord = chain.length > 0 ? chain[chain.length - 1] : null;
    const nextLetter = getRequiredLetter(lastWord);

    useEffect(() => {
        if (status !== "playing") {
            return;
        }

        const timerId = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerId);
                    sessionRef.current += 1;
                    setStatus("finished");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerId);
    }, [status]);

    const submitWord = useCallback(
        async (rawWord) => {
            if (status === "finished" || isValidating) {
                return false;
            }
            const word = rawWord.trim().toLowerCase();

            if (!word) {
                setError(MESSAGES.EMPTY);
                return false;
            }

            if (lastWord && !canChainWords(lastWord, word)) {
                setError(MESSAGES.CHAIN);
                return false;
            }

            if (chain.includes(word)) {
                setError(MESSAGES.REPEATED);
                return false;
            }

            const currentSession = sessionRef.current;
            setIsValidating(true);
            setError("");

            try {
                const exists = await validateWord(word);

                if (currentSession !== sessionRef.current) return false;

                if (!exists) {
                    setError(MESSAGES.NOT_FOUND);
                    return false;
                }

                setChain((prev) => [...prev, word]);
                setTimeLeft(TURN_DURATION);
                setError("");

                if (status === "idle") {
                    setStatus("playing");
                }

                return true;
            } catch (err) {
                if (currentSession !== sessionRef.current) return false;

                setError(err instanceof Error ? err.message : MESSAGES.API_ERROR);
                return false;
            } finally {
                if (currentSession === sessionRef.current) {
                    setIsValidating(false);
                }
            }
        },
        [chain, isValidating, lastWord, status]
    );

    const restartGame = useCallback(() => {
        sessionRef.current += 1;
        setChain([]);
        setTimeLeft(TURN_DURATION);
        setStatus("idle");
        setError("");
        setIsValidating(false);
    }, []);

    return {
        chain,
        score,
        wordsCount,
        lastWord,
        nextLetter,
        timeLeft,
        status,
        error,
        isValidating,
        submitWord,
        restartGame,
    };
}