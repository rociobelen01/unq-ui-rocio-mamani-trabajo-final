import { useEffect, useRef, useState } from "react";
import { Button } from "../Button/Button";
import "./WordForm.css"

export function WordForm({
    nextLetter,
    error,
    isValidating,
    disabled,
    resetTrigger,
    onSubmitWord,
}) {
    const [wordInput, setWordInput] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        if (!disabled) {
            inputRef.current?.focus();
        }
    }, [disabled, resetTrigger]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (disabled || isValidating) return;

        const accepted = await onSubmitWord(wordInput);
        if (accepted) {
            setWordInput("");
        }
    };

    return (
        <section className="input-section">
            <form className="word-form" onSubmit={handleSubmit}>
                <input
                    ref={inputRef}
                    type="text"
                    value={wordInput}
                    onChange={(e) => setWordInput(e.target.value)}
                    placeholder={
                        nextLetter ? `Palabra con ${nextLetter}...` : "Escribí una palabra..."
                    }
                    disabled={disabled || isValidating}
                    autoComplete="off"
                />
                <Button type="submit" color="var(--timer-color)" glow disabled={disabled || isValidating} >
                    {isValidating ? "Validando..." : "Enviar"}
                </Button>
            </form>
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}
        </section>
    );
}