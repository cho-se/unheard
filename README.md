<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/icon-white.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/icon-black.svg" />
    <img src="assets/brand/unheard-icon.svg" alt="Unheard Star-Guitar Logo" width="112" height="112" />
  </picture>

  <h1>Unheard</h1>
  <p><strong><em>All songs deserve lyrics.</em></strong></p>

  <p>
    <a href="https://cho-se.github.io/unheard/"><strong>Abrir Web App (v2.1.1) ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="https://cho-se.github.io/unheard/versions/v2.1.0/">Archivo v2.1.0</a>
    &nbsp;·&nbsp;
    <a href="https://cho-se.github.io/unheard/versions/v2.0/">Archivo v2.0</a>
    &nbsp;·&nbsp;
    <a href="https://cho-se.github.io/unheard/versions/v1.1.0/">Archivo v1.1.0</a>
    &nbsp;·&nbsp;
    <a href="https://cho-se.github.io/unheard/versions/v1.0/">Archivo v1.0</a>
  </p>

  <p>
    <sub>Crafted with <strong>Antigravity</strong> · Identidad visual (No AI), dirección e idea original por <a href="https://github.com/cho-se"><strong>cho-se</strong></a></sub>
  </p>
</div>

---

## ¿Qué es Unheard?

Los catálogos convencionales de letras cubren la música comercial, pero dejan en silencio miles de canciones independientes, demos caseros, lados B, grabaciones en vivo, música regional o pistas olvidadas que jamás tuvieron letra sincronizada en internet.

**Unheard** parte de una premisa simple —***All songs deserve lyrics.***—: es un estudio web ligero, gratuito y 100 % privado en el navegador que **escucha directamente el audio real de una pista** (desde un enlace de YouTube / YouTube Music o desde un archivo de audio local) usando la comprensión multimodal de **Google Gemini 3.5+** para transcribir y sincronizar cada verso y cada sílaba en formato `.lrc`.

---

## Novedades en `v2.1.1`

- **Corrección del error `HTTP 403` en llamadas a la API de Gemini**: Se reemplazó la llamada inicial a `/v1beta/interactions` (que devolvía `403 PERMISSION_DENIED` en claves estándar de Google AI Studio desde navegador) por el endpoint directo `:generateContent` compatible con Gemini 3.5+ (sin parámetros obsoletos `temperature`/`topP`, filtrando bloques `thought` y con reintento automático si un modelo no acepta `thinkingConfig`).
- **Archivo completo en `versions/`**: Se añadieron [`versions/v2.1.0/`](versions/v2.1.0/index.html) y [`versions/v2.1.1/`](versions/v2.1.1/index.html) junto a `v2.0`, `v1.1.0` y `v1.0`.

---

## Novedades en `v2.1.0`

- **Botón `Re-Sync AI` (re-sincronización de tiempos sobre letras editadas)**:
  - Permite que la IA vuelva a escuchar el audio y **reparta nuevamente los tiempos palabra por palabra, sílabas extendidas y cierres de verso** cuando el usuario haya corregido o editado la letra manualmente, **sin escribir nuevas letras ni alterar una sola palabra o salto de verso del usuario** (con respaldo completo de **Undo** / `Ctrl+Z`).
- **Eliminación completa del fondo *Ambient Blur***:
  - Se retiró por completo el sistema *Ambient Blur* para mantener una estética **100 % Neo-Brutalista monocromática pura** y de máximo contraste en todo momento.
- **Archivo histórico ampliado**: Se conserva [`v2.0`](versions/v2.0/index.html) junto con [`v1.1.0`](versions/v1.1.0/index.html) y [`v1.0`](versions/v1.0/index.html) dentro del repositorio y en GitHub Pages.

---

## Novedades en `v2.0`

- **Nueva identidad artesanal (100 % hecha sin IA)**:
  - Nuevo isotipo **Star-Guitar** diseñado a mano por **cho-se**, fusionando una guitarra con la estrella que simboliza la transcripción acústica mediante Gemini / IA, acompañado del nuevo lema *"All songs deserve lyrics."*
  - **Favicon e iconografía SVG adaptativos**: cambian automáticamente entre blanco y negro según el tema claro u oscuro del navegador y de GitHub (`prefers-color-scheme`) para nunca perder contraste.
- **Rediseño Neo-Brutalista Monocromático + Terminal Editorial**:
  - Interfaz de alto contraste con bordes rectos (`0px`), sombras sólidas desplazadas y controles tipo estudio/terminal.
  - **Sistema tipográfico local curado**:
    - `Another Typewriter` para titulares editoriales y cabecera.
    - `JetBrains Mono` (Variable + Italic) para subtítulos, etiquetas, acentos, medidores y marcas de tiempo.
    - `Plus Jakarta Sans` (Variable + Italic) para controles de interfaz y edición cómoda de letras.
- **Dynamic Ambient Blur (estilo *Better Lyrics*)** *(eliminado en `v2.1.0`, conservado en [`versions/v2.0/`](versions/v2.0/index.html))*:
  - Fondo reactivo fijo detrás del estudio que extrae la miniatura mediana (`mqdefault.jpg`) del video de YouTube activo en dos capas `120vmax` girando en sentidos opuestos (`45s` y `60s`) con mezcla `screen`, viñeta radial oscura de contraste, *crossfade* suave de `1s` entre canciones y retorno limpio a negro neutro si no hay video o el ID falla.
- **Motor acústico Word-Sync v2.0**:
  - **Cadencia vocal real no uniforme**: prompt e inferencia con razonamiento activo para medir el ataque acústico real de cada palabra a lo largo de todo el verso en lugar de espaciar palabras uniformemente al inicio.
  - **Estiramiento silábico intra-palabra (melismas)**: soporte nativo en prompt, parser, monitor karaoke, inspector visual y exportador para vocales alargadas dentro de una misma palabra sin espacios intermedios (por ejemplo, `<00:20.00>am<00:20.05>o<00:21.00>r` renderiza la palabra única **`amor`** alterando únicamente la duración de la `o`).
  - **Cierre obligatorio de verso (`<mm:ss.xx>`)**: cada línea cierra explícitamente cuando termina de sonar su última palabra (ej. `... <01:13.11> importarme <01:13.90>`), evitando que la última palabra quede encendida durante solos o puentes instrumentales largos.
- **Actualización a Gemini 3.5 y variantes**:
  - Soporte nativo para `gemini-3.5-flash-lite`, `gemini-3.6-flash` (sucesor activo de `3.5 Flash`), `gemini-3.5-flash`, `gemini-3.8-flash` y la familia `gemini-4` sobre la nueva **Interactions API** (con respaldo automático y eliminación de parámetros de muestreo obsoletos).
- **Corrección de autocompletado de metadatos**: limpiar o reemplazar un enlace de YouTube ahora restablece y actualiza inmediatamente `Track Title` y `Artist` con los datos del nuevo enlace.
- **Archivo histórico completo**: tanto [`v1.0`](versions/v1.0/index.html) como [`v1.1.0`](versions/v1.1.0/index.html) permanecen disponibles dentro del repositorio y en GitHub Pages.

---

## Características principales

- **Exportación instantánea en 3 formatos**: **Word-Sync** (Enhanced LRC palabra por palabra y sílaba por sílaba con cierre de verso), **Standard LRC** (verso por verso) y **Plain Text** (`.txt`).
- **Re-Sync AI no destructivo**: edita libremente cualquier palabra o verso y pulsa **Re-Sync AI** para que Gemini vuelva a repartir los tiempos acústicos sobre tu texto exacto sin reescribirlo.
- **YouTube + Local Audio**:
  - **YouTube / YouTube Music**: escucha el flujo directo y autocompleta título y artista.
  - **Local Audio** (`.mp3`, `.flac`, `.m4a`, `.wav`, `.ogg`, `.opus`): transcribe y sincroniza pistas locales que ni siquiera están subidas a internet.
- **Live Monitor & Lyric Studio**:
  - Reproductor sincronizado con resaltado en tiempo real (incluyendo sílabas intra-palabra e indicador de puentes instrumentales).
  - Edición fluida por versos, inspector desplegable de sílabas y marca `END` de cierre de verso, *Time Offset* global no destructivo (`-5s` a `+5s`), interruptor `Tags [ti/ar]` e historial **Undo** (`Ctrl+Z`).
- **100 % Client-Side**: tu API Key gratuita de [Google AI Studio](https://aistudio.google.com/app/apikey) se guarda exclusivamente en el `localStorage` de tu navegador, con modelo *Fallback* opcional ante límites `HTTP 429`.

---

## Estructura del proyecto

```text
.
├── index.html                  # Estudio principal Unheard v2.1.1 (GitHub Pages)
├── Iniciar Unheard.sh          # Lanzador HTTP local (evita Error 153 de YouTube)
├── README.md                   # Documentación oficial del proyecto
├── assets/
│   ├── brand/                  # Logos artesanales v3.1 (No AI) y favicon adaptativo
│   │   ├── favicon.svg
│   │   ├── icon-white.svg
│   │   ├── icon-black.svg
│   │   ├── unheard-icon.svg
│   │   ├── unheard-icon-transparent.png
│   │   ├── unheard-icon-mono.png
│   │   └── unheard-lockup-dark.png
│   └── fonts/                  # Tipografías locales (Another Typewriter, JetBrains Mono, Plus Jakarta Sans)
└── versions/
    ├── v1.0/
    │   └── index.html          # Versión 1.0 preservada
    ├── v1.1.0/
    │   └── index.html          # Versión 1.1.0 preservada
    ├── v2.0/
    │   └── index.html          # Versión 2.0 preservada
    ├── v2.1.0/
    │   └── index.html          # Versión 2.1.0 preservada
    └── v2.1.1/
        └── index.html          # Versión 2.1.1 preservada
```

---

## Créditos

- **Identidad visual v3.1 (logo Star-Guitar y lema sin IA), idea original, curaduría tipográfica y dirección creativa**: [**cho-se**](https://github.com/cho-se).
- **Ingeniería de software, diseño de interfaz Neo-Brutalista y motor acústico**: Creado con **Antigravity** (Google DeepMind).
