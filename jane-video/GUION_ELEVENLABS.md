# Guion para ElevenLabs — "La historia de Jane"

Genera **dos audios** por separado y guárdalos en `public/audio/`:

| Archivo | Qué es |
|---|---|
| `public/audio/gancho.mp3` | Voz del gancho (antes de la canción) |
| `public/audio/historia.mp3` | Voz de la historia (después de la canción) |
| `public/audio/jane.mp3` | La canción "Jane" (Jefferson Starship, 1979) |

Consejo de voz: narrador masculino o femenino grave, tono documental/misterioso,
estabilidad ~40 %, estilo ~30 %. Deja una pausa corta (los "…" ayudan) entre bloques.

---

## 1) GANCHO → `gancho.mp3`  (~8 s)

> En 1978 esta banda se desmoronó en plena gira. Perdió a sus dos cantantes… y a su baterista. Todos la daban por muerta. Hasta que sonó esto.

*(aquí entra la canción en la parte "Jane…" ~9 s)*

---

## 2) HISTORIA → `historia.mp3`  (~60 s)

Léelo en un solo audio, con una pausa de medio segundo entre párrafos:

> La banda era Jefferson Starship. En la gira europea de 1978 todo explotó: Grace Slick y Marty Balin, sus dos voces, se fueron.
>
> Paul Kantner no se rindió. Levantó el teléfono y llamó a Mickey Thomas, la voz de Fooled Around and Fell in Love.
>
> En la batería sumaron a Aynsley Dunbar, que venía de Journey. Y dejaron que la guitarra de Craig Chaquico rugiera como nunca.
>
> En junio de 1979 entraron al estudio. El bajista David Freiberg traía una canción escrita con Jim McPherson. Se llamaba Jane.
>
> ¿Y quién era Jane? Freiberg lo confesó: era una exnovia suya… que ni siquiera se llamaba Jane.
>
> Jane abrió el disco Freedom at Point Zero y llegó al número 14 del Billboard. La banda que todos daban por muerta estaba más viva que nunca.
>
> Décadas después sigue sonando: en la película Wet Hot American Summer, en GTA IV, en Rock Band… y hoy es la entrada del luchador Orange Cassidy.
>
> Una canción para una chica que no se llamaba Jane… salvó a toda una banda. Sígueme para más historias detrás de las canciones.

Si cambias el texto en ElevenLabs, cambia también el mismo texto en `src/config.ts`
(los subtítulos salen de ahí).
