# PokéUNO Dex — Asistente & Marcador

> **PokéUNO** es una aplicación web compañera de mesa (**PWA**) diseñada para partidas físicas de **UNO: Pokémon (Edición Espada y Escudo / Mattel GTH24-4D70-G1)**.

🔗 **Abrir la app en línea:** `[https://<tu-usuario>.github.io/<tu-repositorio>](https://cesarpc1307.github.io/Pok-UNO-Dex-Asistente-Marcador/)` *(reemplaza con tu enlace de GitHub Pages)*

---

## ¿En qué consiste esta herramienta?

No es un juego contra bots: es un **asistente visual y marcador de mesa** pensado para usarse en el celular mientras juegas con tu baraja física. Funciona sin internet una vez instalada o abierta en el navegador, y guarda la partida automáticamente en el dispositivo.

### 1. Marcador Inteligente y Calculadora Visual de Rondas
- **De 2 a 10 entrenadores** con nombres editables y barra de progreso en vivo hacia la meta.
- **Dos modalidades de juego:**
  - **Estándar (Oficial):** El ganador de la mano suma los puntos de las cartas que quedaron en las manos de los demás. Gana el primero en alcanzar la meta.
  - **Alternativo (Inverso / Supervivencia):** Cada jugador acumula los puntos de sus propias cartas restantes. Cuando alguien llega a la meta, gana quien tenga **menos puntos**.
- **Meta flexible con sugerencias rápidas:** Por defecto `500` puntos (regla oficial), con accesos rápidos de `150` / `250` para duelos rápidos 1v1, `750` o `1000` para torneos, o cualquier valor personalizado.
- **Calculadora táctil con miniaturas reales:** Al terminar una ronda, tocas directamente la imagen de cada carta que quedó en mano (`0–9`, Acción de `20 pts` o Comodines de `50 pts`) sin tener que recordar nombres ni valores, o puedes cambiar a **Entrada Directa** si ya sumaron los puntos en la mesa.
- **Historial y corrección:** Registro de todas las rondas jugadas y botón para deshacer la última ronda en caso de error.

### 2. Pokédex de Cartas y Reglamento Oficial
- **Catálogo visual completo (18 entradas):** Desde el reverso Espada y Escudo hasta Pikachu (`0`), los iniciales de Galar y Kanto, Zacian (`7`), Zamazenta (`8`), Mewtwo (`9`), cartas de acción y comodines exclusivos.
- **Ficha técnica por carta:** Número de Pokédex Nacional, tipo, valor en puntos, regla oficial, qué ocurre si sale volteada al inicio de la partida y curiosidad.
- **Reglamento oficial completo:** Composición exacta de las **112 cartas**, preparación, regla de robo voluntario, cierre de ronda y tabla de puntuación.

### 3. Asistente Rápido de Dudas en Partida (`¿Duda con una carta?`)
Un botón flotante siempre accesible para resolver discusiones al instante sin perder el marcador:
- **Desafío del `+4` (Eeveeluciones):** Qué pasa si quien lanzó el `+4` es culpable (roba 4) o inocente (quien desafió roba 6).
- **Snorlax — Bloqueo de Tráfico:** El siguiente jugador roba 3 cartas, puede descartar opcionalmente todas las cartas del color elegido de toda su mano (como descarte simple) y ahí termina su turno.
- **Greninja — Fuerte Afecto:** El siguiente jugador roba 1 carta; si no coincide con el color elegido, roba una segunda carta (máximo 2) y conserva su turno normal.
- **Carta inicial volteada**, **robo voluntario** y penalización por no gritar **"UNO"**.

---

## Características técnicas

- **Instalable como App (PWA):** Compatible con *"Instalar App"* en Android/Chrome/Edge y *"Añadir a pantalla de inicio"* en iOS Safari, con caché offline mediante Service Worker (`sw.js`).
- **Bilingüe en vivo (`ES | EN`):** Cambia entre español e inglés en cualquier momento sin perder los puntos de la partida.
- **Diseño Pokémon Espada y Escudo:** Interfaz oscura estilo SmartRotom pensada *mobile-first* para pantallas táctiles.
- **Persistencia local:** Guardado automático en `localStorage` para no perder la partida si recargas o cierras el navegador.

---

## Atribución

Contenido y nombres de cartas basados en las reglas oficiales de **Mattel Games (GTH24-4D70-G1)** y documentación de **WikiDex.net** (licencia CC BY-SA). Pokémon y UNO son marcas registradas de Nintendo/Creatures Inc./GAME FREAK inc. y Mattel.
