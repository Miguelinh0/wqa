// ============================================================
//  CONFIGURACIÓN DEL VIDEO "LA HISTORIA DE JANE"
//  Aquí se ajustan audios, tiempos y guion. Todo lo demás se
//  recalcula solo.
// ============================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// ---------- AUDIOS (poner los archivos en public/audio/) ----------
export const AUDIO = {
  // Voz del gancho inicial (ElevenLabs)
  hook: "audio/gancho.mp3",
  // La canción completa "Jane"
  song: "audio/jane.mp3",
  // Voz de la historia (ElevenLabs)
  story: "audio/historia.mp3",
};

// Segundo exacto de la canción donde empieza la parte "Jane..." que suena
// después del gancho. Ajustar cuando llegue el audio.
export const SONG_DROP_START_SEC = 0;
// Cuántos segundos suena la canción sola antes de seguir con la historia
export const SONG_DROP_DURATION_SEC = 9;
// Volumen de la canción de fondo mientras habla el narrador (0 = sin fondo)
export const MUSIC_BED_VOLUME = 0.12;

// Duraciones por defecto (si todavía no hay audios en public/audio)
export const DEFAULT_HOOK_SEC = 8;
export const WORDS_PER_SEC = 2.7;

// ---------- GUION ----------
export const HOOK_TEXT =
  "En 1978 esta banda se desmoronó en plena gira. Perdió a sus dos cantantes… y a su baterista. Todos la daban por muerta. Hasta que sonó esto.";

export type BeatId =
  | "caida"
  | "llamada"
  | "banda"
  | "estudio"
  | "secreto"
  | "exito"
  | "legado"
  | "cierre";

export const STORY_BEATS: { id: BeatId; text: string }[] = [
  {
    id: "caida",
    text: "La banda era Jefferson Starship. En la gira europea de 1978 todo explotó: Grace Slick y Marty Balin, sus dos voces, se fueron.",
  },
  {
    id: "llamada",
    text: "Paul Kantner no se rindió. Levantó el teléfono y llamó a Mickey Thomas, la voz de Fooled Around and Fell in Love.",
  },
  {
    id: "banda",
    text: "En la batería sumaron a Aynsley Dunbar, que venía de Journey. Y dejaron que la guitarra de Craig Chaquico rugiera como nunca.",
  },
  {
    id: "estudio",
    text: "En junio de 1979 entraron al estudio. El bajista David Freiberg traía una canción escrita con Jim McPherson. Se llamaba Jane.",
  },
  {
    id: "secreto",
    text: "¿Y quién era Jane? Freiberg lo confesó: era una exnovia suya… que ni siquiera se llamaba Jane.",
  },
  {
    id: "exito",
    text: "Jane abrió el disco Freedom at Point Zero y llegó al número 14 del Billboard. La banda que todos daban por muerta estaba más viva que nunca.",
  },
  {
    id: "legado",
    text: "Décadas después sigue sonando: en la película Wet Hot American Summer, en GTA IV, en Rock Band… y hoy es la entrada del luchador Orange Cassidy.",
  },
  {
    id: "cierre",
    text: "Una canción para una chica que no se llamaba Jane… salvó a toda una banda. Sígueme para más historias detrás de las canciones.",
  },
];

// Cuando llegue el audio de la historia se pueden fijar a mano los segundos
// (dentro de historia.mp3) donde empieza cada bloque. Si queda en null se
// reparten proporcionalmente a la cantidad de palabras.
export const BEAT_STARTS_SEC: number[] | null = null;

export const wordCount = (s: string) => s.trim().split(/\s+/).length;
