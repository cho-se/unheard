<div align="center">
  <img src="assets/unheard-icon.svg" alt="Unheard Logo" width="112" height="112" />

  <h1>unheard</h1>
  <p><em>The place for unknown &amp; forgotten songs.</em></p>

  <p>
    <a href="https://cho-se.github.io/unheard/"><strong>Abrir Web App (v1.1.0) ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="https://cho-se.github.io/unheard/versions/v1.0/">Archivo v1.0</a>
  </p>

  <p>
    <sub>Creada con <strong>Antigravity</strong> · Dirección e idea original por <a href="https://github.com/cho-se"><strong>cho-se</strong></a></sub>
  </p>
</div>

---

## ¿En qué se basa Unheard?

Los catálogos de letras convencionales (como Musixmatch, Genius o LRCLIB) cubren muy bien la música comercial, pero dejan en silencio miles de canciones independientes, demos caseros, lados B, grabaciones en vivo, música regional o pistas olvidadas que jamás tuvieron letra publicada en internet.

**Unheard** nace para darles letra a esas canciones: es un estudio web ligero y gratuito que **escucha directamente el audio real de una pista** —ya sea desde un link de YouTube / YouTube Music o desde un archivo de audio local— aprovechando la comprensión multimodal nativa de la **API gratuita de Google Gemini** para transcribir la voz y sincronizarla con precisión acústica en formato `.lrc`.

En lugar de buscar letras preexistentes o dividir matemáticamente la duración de una línea entre sus palabras, **Unheard** mide la cadencia real del cantante: detecta cada frase musical, separa automáticamente los versos según las pausas respiratorias y registra el instante exacto (`<mm:ss.xx>`) en que se canta cada palabra individual, ignorando silencios y secciones instrumentales.

---

## Novedades en `v1.1.0`

- **Segmentación multi-verso reforzada**: Nuevo prompt con ejemplos multi-línea estrictos (3 a 8 palabras por verso) respaldado por un **auto-segmentador acústico** en el parser que divide automáticamente frases largas según pausas respiratorias reales, puntuación y métrica vocal, evitando que una canción pueda colapsar en un solo verso.
- **6 temas de estudio + Ajustador de Tono de Acento (360°)**: Paletas *Phosphor*, *Oxide*, *Midnight*, *Forest*, *Pure OLED* y *Paper* (modo claro), acompañadas de un deslizador de espectro completo (`0°–360°`) y muestras rápidas con cálculo automático de contraste WCAG.
- **Identidad editorial Spanglish**: Interfaz limpia y natural con titulares editoriales (*Track Source*, *Live Monitor*, *Lyric Studio*, *Time Offset*) e indicaciones claras en español.
- **Archivo histórico en el repositorio**: La versión inicial `v1.0` se conserva íntegra dentro del repositorio en [`versions/v1.0/`](versions/v1.0/index.html) y en los Releases oficiales.

---

## Características principales

- **Motor acústico Word-Sync universal**: Una sola transcripción genera marcas reales palabra por palabra (`[mm:ss.xx] <mm:ss.xx> palabra...`), permitiendo exportar al instante como **Standard LRC** (verso por verso), **Word-Sync** (karaoke palabra por palabra real) o **Plain Text** (`.txt`).
- **YouTube + Local Audio**:
  - **YouTube / YouTube Music**: Escucha el flujo directo sin descargar el video y autocompleta título y artista.
  - **Local Audio** (`.mp3`, `.flac`, `.m4a`, `.wav`, `.ogg`, `.opus`): Sincroniza y transcribe pistas guardadas en tu dispositivo que ni siquiera existen en YouTube.
- **Live Monitor bidireccional**: Reproductor sincronizado en vivo (*YouTube IFrame API* y *HTML5 Audio*) con resaltado palabra por palabra y salto instantáneo al hacer clic en cualquier verso.
- **Lyric Studio cómodo para corregir**:
  - Salto de línea automático, navegación fluida con teclado (`↑`/`↓`, `Enter` para dividir versos, `Backspace` para borrar vacíos), botón de cronómetro para estampar el segundo actual, micro-ajustes `±0.15s` e historial **Undo** (`Ctrl+Z`).
  - **Preservación inteligente de tiempos**: Corregir errores ortográficos conserva intactos los tiempos `<mm:ss.xx>` originales de cada palabra, con inspector desplegable en modo *Word-Sync*.
- **Time Offset (`-5s` a `+5s`) & Tags opcionales**: Deslizador global continuo no destructivo (`0.05s`) e interruptor `Tags [ti/ar]` para incluir u ocultar encabezados según tu reproductor.
- **100 % privado en tu navegador**: Sin servidores propios ni bases de datos externas. Tu API Key gratuita de [Google AI Studio](https://aistudio.google.com/app/apikey) vive únicamente en `localStorage`, con modelo *Fallback* opcional ante límites `HTTP 429`.

---

## Cómo usarla

1. Abre **[cho-se.github.io/unheard](https://cho-se.github.io/unheard/)**.
2. Entra en **Studio Settings** (icono de paleta arriba a la derecha), elige tu tema/tono de acento y pega tu API Key gratuita de [Google AI Studio](https://aistudio.google.com/app/apikey).
3. En **Track Source**, pega un link de YouTube o sube un archivo en **Local Audio**, y pulsa **Transcribe Track**.
4. Verifica el resultado en **Live Monitor**, afina cualquier verso en **Lyric Studio**, selecciona **Standard LRC**, **Word-Sync** o **Plain Text** y pulsa **Download `.lrc`**.

---

## Estructura del repositorio

```text
.
├── index.html                  # Aplicación principal Unheard v1.1.0 (GitHub Pages)
├── README.md                   # Documentación y créditos del proyecto
├── assets/
│   ├── unheard-icon.svg        # Icono principal rediseñado (SVG)
│   ├── unheard-icon.png        # Icono principal (1024×1024 PNG)
│   ├── unheard-icon-mono.svg   # Edición monocromática (SVG)
│   └── unheard-icon-mono.png   # Edición monocromática (1024×1024 PNG)
└── versions/
    └── v1.0/
        └── index.html          # Versión 1.0 preservada en el repositorio
```

---

## Créditos

- **Desarrollo, arquitectura y diseño de interfaz/iconografía**: Creado por **Antigravity** (asistente agéntico de ingeniería y diseño de Google DeepMind).
- **Idea original, dirección creativa y curaduría del proyecto**: [**cho-se**](https://github.com/cho-se).
