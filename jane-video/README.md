# Jane — la historia detrás de la canción (video vertical animado)

Video 1080×1920 a 30 fps hecho con código usando [Remotion](https://remotion.dev).
Estructura:

1. **Gancho** (voz) — 1978, la banda se derrumba, electrocardiograma que se aplana, la aguja cae sobre el vinilo.
2. **Drop** — suena "Jane…": letras de neón que golpean con el bajo de la canción, anillo de espectro y estrellas en warp.
3. **Historia** (voz + canción de fondo bajita), 8 escenas: la caída, la llamada, la banda nueva, el estudio, el secreto de Jane, el éxito (#14 Billboard), el legado y el cierre con llamado a seguir.

Subtítulos animados palabra por palabra, efectos de sonido propios (`public/sfx`), grano de película y viñeta.

## Cómo poner los audios

1. Copia los audios a `public/audio/` con estos nombres: `gancho.mp3`, `jane.mp3`, `historia.mp3` (ver `GUION_ELEVENLABS.md`).
2. En `src/config.ts` pon en `SONG_DROP_START_SEC` el segundo de la canción donde empieza la parte "Jane…".
3. La duración del video se ajusta sola al largo de las voces.
4. (Opcional) Para sincronizar perfecto cada escena con la voz, pon en `BEAT_STARTS_SEC` el segundo donde empieza cada párrafo dentro de `historia.mp3`.

## Comandos

```bash
npm i
npx remotion studio          # previsualizar
npx remotion render JaneHistoria out/jane.mp4   # exportar
```
