# Guion para ElevenLabs — "Jane!" (The Long Faces): la historia que cuenta la canción

Se dice que la canción habla de **Jane Toppan, "Jolly Jane"**, una enfermera de Massachusetts
que confesó 31 asesinatos. La banda nunca dio un significado oficial, por eso el guion dice
"se dice que".

Genera **dos audios** por separado y guárdalos en `public/audio/`:

| Archivo | Qué es |
|---|---|
| `public/audio/gancho.mp3` | Voz del gancho (antes de la canción) |
| `public/audio/historia.mp3` | Voz de la historia (después de la canción) |
| `public/audio/jane.mp3` | La canción "Jane!" de The Long Faces |

Consejo de voz: tono de cuento de terror, grave y pausado. Estabilidad ~35 %, estilo ~35 %.
Los "…" marcan pausas dramáticas.

---

## 1) GANCHO → `gancho.mp3`  (~8 s)

> Esta canción suena a canción de amor… pero se dice que habla de una enfermera que confesó treinta y un asesinatos. Escúchala.

*(aquí entra la canción en la parte "Jane you early…", unos 9 s)*

---

## 2) HISTORIA → `historia.mp3`  (~70 s)

Léelo en un solo audio, con una pausa de medio segundo entre párrafos:

> Antes de ser Jane, se llamaba Honora Kelley. Nació en Boston a mediados del 1800… y siendo una niña, su padre la dejó en un orfanato.
>
> Después la entregaron como sirvienta a la familia Toppan, en Lowell. Ahí le quitaron hasta su nombre: desde entonces fue Jane Toppan.
>
> Años más tarde estudió enfermería en Cambridge. Era tan simpática que todos la llamaban Jolly Jane… la alegre Jane.
>
> Pero detrás de esa sonrisa, Jane experimentaba con sus pacientes. Les daba morfina a escondidas… y miraba cómo se apagaban.
>
> En 1901 llegó a cuidar a la familia Davis, en Cape Cod. En pocas semanas murieron la madre, el padre y dos de sus hijas.
>
> Un análisis encontró veneno en la hija menor. Jane fue arrestada en octubre de 1901… y confesó treinta y un asesinatos. Algunos creen que fueron cerca de cien.
>
> La declararon demente. Pasó el resto de su vida encerrada en el hospital psiquiátrico de Taunton, donde murió en 1938.
>
> Más de un siglo después, una banda inglesa le cantó como si fuera una canción de amor. Ahora, cada vez que escuches Jane… sabrás quién era. Sígueme para más historias detrás de las canciones.

Si cambias el texto en ElevenLabs, cambia también el mismo texto en `src/config.ts`
(los subtítulos salen de ahí).
