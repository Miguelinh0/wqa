// ============================================================
//  CONFIGURACIÓN DEL VIDEO "JANE!" — la historia que cuenta la canción
//  (The Long Faces, 2018 · se dice que habla de Jane Toppan)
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
  // La canción "Jane!" completa
  song: "audio/jane.mp3",
  // Voz de la historia (ElevenLabs)
  story: "audio/historia.mp3",
};

// Segundo exacto de la canción donde empieza la parte "Jane you early…"
// que suena después del gancho. Ajustar cuando llegue el audio.
export const SONG_DROP_START_SEC = 41.2; // "And Jane, you're early…" (1er coro)
// Cuántos segundos suena la canción sola antes de seguir con la historia
export const SONG_DROP_DURATION_SEC = 10;
// Volumen de la canción de fondo mientras habla el narrador (0 = sin fondo)
export const MUSIC_BED_VOLUME = 0.12;

// Duraciones por defecto (si todavía no hay audios en public/audio)
export const DEFAULT_HOOK_SEC = 8;
export const WORDS_PER_SEC = 2.6;

// ---------- GUION ----------
export const HOOK_TEXT =
  "Esta canción suena a canción de amor… pero se dice que habla de una enfermera que confesó treinta y un asesinatos. Escúchala.";

export type BeatId =
  | "huerfana"
  | "nombre"
  | "enfermera"
  | "veneno"
  | "davis"
  | "arresto"
  | "encierro"
  | "cierre";

export const STORY_BEATS: { id: BeatId; text: string }[] = [
  {
    id: "huerfana",
    text: "Antes de ser Jane, se llamaba Honora Kelley. Nació en Boston a mediados del 1800… y siendo una niña, su padre la dejó en un orfanato.",
  },
  {
    id: "nombre",
    text: "Después la entregaron como sirvienta a la familia Toppan, en Lowell. Ahí le quitaron hasta su nombre: desde entonces fue Jane Toppan.",
  },
  {
    id: "enfermera",
    text: "Años más tarde estudió enfermería en Cambridge. Era tan simpática que todos la llamaban Jolly Jane… la alegre Jane.",
  },
  {
    id: "veneno",
    text: "Pero detrás de esa sonrisa, Jane experimentaba con sus pacientes. Les daba morfina a escondidas… y miraba cómo se apagaban.",
  },
  {
    id: "davis",
    text: "En 1901 llegó a cuidar a la familia Davis, en Cape Cod. En pocas semanas murieron la madre, el padre y dos de sus hijas.",
  },
  {
    id: "arresto",
    text: "Un análisis encontró veneno en la hija menor. Jane fue arrestada en octubre de 1901… y confesó treinta y un asesinatos. Algunos creen que fueron cerca de cien.",
  },
  {
    id: "encierro",
    text: "La declararon demente. Pasó el resto de su vida encerrada en el hospital psiquiátrico de Taunton, donde murió en 1938.",
  },
  {
    id: "cierre",
    text: "Más de un siglo después, una banda inglesa le cantó como si fuera una canción de amor. Ahora, cada vez que escuches Jane… sabrás quién era. Sígueme para más historias detrás de las canciones.",
  },
];

// Cuando llegue el audio de la historia se pueden fijar a mano los segundos
// (dentro de historia.mp3) donde empieza cada bloque. Si queda en null se
// reparten proporcionalmente a la cantidad de palabras.
// Medidos sobre historia.mp3 (transcripción + pausas)
export const BEAT_STARTS_SEC: number[] | null = [0, 10.8, 21.1, 30.4, 40.6, 50.5, 64.2, 74.3];

export const wordCount = (s: string) => s.trim().split(/\s+/).length;
