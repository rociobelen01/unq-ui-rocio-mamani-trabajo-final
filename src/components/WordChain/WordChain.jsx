import "./WordChain.css"

export function WordChain({ chain }) {
    return (
        <section className="chain-section">
            <h2>Cadena</h2>

            {chain.length === 0 ? (
                <p className="empty-chain">Todavía no hay palabras en la cadena.</p>
            ) : (
                <ul className="word-chain">
                    {chain.map((word, index) => (
                        <li key={`${word}-${index}`} className="word-chip">
                            <span>{word}</span>
                            {index < chain.length - 1 && (
                                <span className="arrow" aria-hidden="true">
                                    →
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}