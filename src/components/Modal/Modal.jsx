import { useEffect } from "react";
import { Button } from "../Button/Button";
import "./Modal.css";

export function Modal({
    isOpen,
    onClose,
    title,
    icon,
    maxWidth = "480px",
    children,
}) {
    useEffect(() => {
        if (!isOpen) {
            return;
        }
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={onClose}
        >
            <div className="modal-card" style={{ maxWidth }} onClick={(e) => e.stopPropagation()}>
                <div className="modal-card__header">
                    <h2 id="modal-title" className="modal-card__title">
                        {icon && <span aria-hidden="true">{icon}</span>}
                        <span>{title}</span>
                    </h2>
                    <button type="button" className="modal-card__close" onClick={onClose} aria-label="Cerrar ventana">
                        ✕
                    </button>
                </div>
                <div className="modal-card__body">{children}</div>
                <div className="modal-card__footer">
                    <Button variant="primary" glow onClick={onClose}>
                        Cerrar
                    </Button>
                </div>
            </div>
        </div>
    );
}