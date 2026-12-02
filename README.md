# Palabras Encadenadas

Trabajo Final Integrador (TFI) de la materia **Construcción de Interfaces de Usuario** — Universidad Nacional de Quilmes (UNQ).

## Reglas del juego
- La partida comienza al ingresar la primera palabra válida.
- Cada nueva palabra debe:
  - Existir en el diccionario español (validado mediante la API de la cátedra).
  - No haber sido utilizada previamente en la misma partida.
  - Comenzar con la **última letra** de la palabra válida anterior.
- El jugador dispone de **15 segundos** por turno; cada acierto reinicia el temporizador y suma **1 punto por cada letra** de la palabra ingresada.
- Si el tiempo llega a `00:00`, la partida finaliza y se muestra el puntaje total junto con la cantidad de palabras válidas encadenadas.


## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/rociobelen01/unq-ui-rocio-mamani-trabajo-final.git
```

Ingresar al directorio del proyecto:

```bash
cd unq-ui-rocio-mamani-trabajo-final
```

Instalar dependencias:

```bash
npm install
```

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Luego abrir el navegador en la dirección la URL: `http://localhost:5173`.


## Tecnologías utilizadas

- **React**
- **Vite**
- **JavaScript (ES6+)**
- **CSS**

