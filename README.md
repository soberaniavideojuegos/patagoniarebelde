# La Patagonia Rebelde: Lucha de clases en el fin del mundo

Videojuego 2D gratuito de plataformas, sigilo y memoria histórica desarrollado por **Soberanía Videojuegos** — segunda entrega de la saga.

Ambientado en el territorio de **Santa Cruz (1920–1921)**, recorre las históricas huelgas obreras y rurales organizadas por la Sociedad Obrera de Río Gallegos (FORA) frente a los grandes latifundios laneros, la carestía y la represión estatal en la estepa austral.

- **Código fuente (GitHub)**: https://github.com/soberaniavideojuegos/patagoniarebelde

## Controles principales

- **Teclado y mouse (PC)**:
  - `Flechas` / `WASD`: moverse y trepar cornisas
  - `Espacio`: saltar
  - `Shift`: alternar caminar (sigilo) / correr
  - `S`: agacharse / ocultarse
  - `C` o `Ctrl`: esquivar
  - `Q` o `Clic`: arrojar adoquín / volante
  - `F`: golpe cercano / empujón defensivo
  - `E`: interactuar (rescatar, palancas, braseros, archivos históricos)
  - `Esc`: pausa y diario histórico
- **Teléfonos y tablets**: joystick táctil izquierdo (caminar/correr/agachar) + botones adaptados de Salto, Atacar contextual, Esquivar y Acción (también disponible modo de gestos libres desde el menú).

## Desarrollo local

Requisitos: Node.js 18+ y npm.

```bash
npm install
npm run dev
```

Para generar la compilación de producción en `./dist`:

```bash
npm run build
```

## Estructura para adaptar a nuevas historias

- `src/game/acts.ts`: definición completa de cada acto (plataformas, guardias, aliados, diálogos, dilemas históricos, paletas e hitos).
- `src/game/pamphlets.ts`: panfletos y recortes históricos coleccionables.
- `src/game/engine.ts`: motor 2D en HTML5 Canvas (física, sigilo, IA de patrullas, clima y cámara).
- `src/audio/chiptuneEngine.ts`: sintetizador 8-bit por Web Audio API.
- `src/components/`: interfaz, HUD táctil/escritorio, modales narrativos y diario histórico.

## Licencia (Copyleft)

Este proyecto busca ser una obra libre y compartible bajo principios **copyleft**:

- **Código fuente**: licenciado bajo **GNU General Public License v3.0 (GPLv3)** (ver archivo `LICENSE`). Podés usar, estudiar, modificar y redistribuir el código siempre que cualquier versión derivada mantenga la misma licencia abierta.
- **Textos narrativos, guiones y diseño original de Soberanía Videojuegos**: licenciados bajo **Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)**.
