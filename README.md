<div align="center">
  <img src="assets/unheard-icon.svg" alt="Unheard Logo" width="112" height="112" />

  <h1>unheard</h1>
  <p><em>El lugar para las canciones poco conocidas.</em></p>

  <p>
    <a href="https://cho-se.github.io/unheard/"><strong>Abrir aplicación web (v1.0) ↗</strong></a>
  </p>
</div>

---

## ¿En qué se basa Unheard?

Las bases de datos de letras tradicionales (como Musixmatch, Genius o LRCLIB) funcionan muy bien con éxitos comerciales, pero dejan fuera miles de canciones independientes, maquetas, lados B, grabaciones en vivo, música regional o temas antiguos que jamás tuvieron letra publicada en internet.

**Unheard** nace para resolver exactamente ese vacío: es un estudio web ligero y gratuito que **escucha directamente el audio real de una canción** —ya sea desde un enlace de YouTube / YouTube Music o desde un archivo de audio local— utilizando la capacidad multimodal nativa de la **API gratuita de Google Gemini** para transcribir la voz y sincronizarla con precisión acústica en formato `.lrc`.

A diferencia de las herramientas que buscan texto preexistente en la web o que dividen matemáticamente la duración de una frase entre el número de palabras, **Unheard v1.0** analiza la cadencia real del cantante: detecta cuándo empieza cada verso y cada palabra individual (sílabas rápidas, pausas respiratorias y notas sostenidas), omitiendo silencios y pasajes instrumentales.

---

## Características principales (v1.0)

- **Motor acústico Word-Sync universal**: Una sola transcripción genera marcas de tiempo reales palabra por palabra (`[mm:ss.xx] <mm:ss.xx> palabra...`), permitiendo exportar al instante tanto en **Word-Sync** (karaoke sílaba/palabra real) como en **LRC Estándar** (verso por verso) o **Texto limpio** (`.txt`) sin duraciones artificiales.
- **Doble fuente de entrada**:
  - **YouTube / YouTube Music**: Procesa el flujo de audio directo sin necesidad de descargar el video, autocompletando título y artista.
  - **Archivos de audio locales** (`.mp3`, `.flac`, `.m4a`, `.wav`, `.ogg`, `.opus`): Ideal para pistas raras guardadas en tu dispositivo que ni siquiera están en YouTube.
- **Monitor y karaoke sincronizado en vivo**: Reproductor integrado bidireccional (mediante *YouTube IFrame API* o *HTML5 Audio*) que ilumina cada palabra en tiempo real y salta a cualquier verso con un clic.
- **Edición cómoda pensada para corregir letras**:
  - Hoja de versos limpia con salto de línea automático, navegación por teclado (`↑`/`↓`), división inteligente de versos con `Enter`, fijación del segundo actual en vivo, micro-ajustes (`±0.15s`) e historial **Deshacer** (`Ctrl+Z`).
  - **Preservación de tiempos por palabra**: Si corriges una falta de ortografía en un verso, Unheard conserva intactas las marcas acústicas `<mm:ss.xx>` originales de cada palabra, e incluye un editor desplegable para afinar palabras individuales.
- **Calibración global continua (`-5s` a `+5s`)**: Deslizador no destructivo con pasos de `0.05s` para compensar cualquier adelanto o retraso general de la pista.
- **Compatibilidad flexible**: Interruptor opcional para incluir u ocultar las etiquetas de encabezado (`[ti:]`, `[ar:]`, `[by:]`) según lo requiera tu reproductor musical.
- **100 % privado en tu navegador**: Sin servidores intermedios ni cuentas. Tu API Key gratuita de [Google AI Studio](https://aistudio.google.com/app/apikey) se guarda únicamente en el `localStorage` de tu dispositivo, con soporte opcional para un segundo modelo de respaldo automático ante límites de cuota (`HTTP 429`).
- **3 temas visuales**: *Ámbar*, *Terracota* y *Papel*.

---

## Cómo usarla

1. Entra en **[cho-se.github.io/unheard](https://cho-se.github.io/unheard/)**.
2. Abre **Ajustes** (arriba a la derecha) y pega tu API Key gratuita de [Google AI Studio](https://aistudio.google.com/app/apikey) (se recomienda `gemini-2.5-flash`).
3. Pega el enlace de YouTube de cualquier canción poco conocida —o sube un archivo de audio local— y pulsa **Transcribir letra**.
4. Reproduce la canción en el **Monitor** para revisar la sincronía, corrige cualquier detalle en la hoja de versos o con el deslizador de sincronía global, elige el formato (**LRC Estándar**, **Word-Sync** o **Texto**) y pulsa **Descargar `.lrc`**.

---

## Estructura del repositorio

```text
.
├── index.html                  # Aplicación completa Unheard v1.0 (Zero-build SPA)
├── README.md                   # Documentación del proyecto
└── assets/
    ├── unheard-icon.svg        # Icono principal rediseñado (vectorial)
    ├── unheard-icon.png        # Icono principal (1024×1024 PNG)
    ├── unheard-icon-mono.svg   # Edición monocromática (vectorial)
    └── unheard-icon-mono.png   # Edición monocromática (1024×1024 PNG)
```
