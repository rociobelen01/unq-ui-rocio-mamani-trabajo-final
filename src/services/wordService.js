const WORD_API_BASE_URL = "https://word-api-hmlg.vercel.app";

export const validateWord = async ( word ) => {
    const queryParams = new URLSearchParams( { word } );
    const response = await fetch(`${WORD_API_BASE_URL}/api/validate?${queryParams}`);

    if (!response.ok) {
        throw new Error("No es posible validar la palabra ingresada.");
    }
    const data = await response.json();
    return data.exists;
};