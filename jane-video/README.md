# "Jane!" (The Long Faces) — la historia que cuenta la canción (video vertical animado)

Video 1080×1920 a 30 fps hecho con código usando [Remotion](https://remotion.dev).
Estructura:

1. **Gancho** (voz): parece una canción de amor → la enfermera a la luz de una vela → "31" con marcas rayadas → la aguja cae sobre el vinilo.
2. **Drop**: suena "Jane you early…" con letras de neón "JANE!" que golpean con el bajo real de la canción.
3. **Historia de Jane Toppan** (voz + canción de fondo bajita), 8 escenas: la huérfana Honora Kelley, el contrato con los Toppan donde le cambian el nombre, "Jolly Jane" la enfermera, la morfina y el pulso que se apaga, la casa de los Davis apagándose ventana por ventana, el periódico del arresto y la confesión (31… ¿100?), las rejas del psiquiátrico de Taunton (1902–1938) y el cierre con llamado a seguir.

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
