import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AUDIO, BeatId, FPS, HOOK_TEXT, MUSIC_BED_VOLUME, SONG_DROP_START_SEC } from "./config";
import { Captions } from "./components/Captions";
import { C, FilmLook, Starfield, clamp } from "./components/fx";
import { HookScene } from "./scenes/HookScene";
import { SongDrop } from "./scenes/SongDrop";
import {
  ArrestoScene,
  CierreScene,
  DavisScene,
  EncierroScene,
  EnfermeraScene,
  HuerfanaScene,
  NombreScene,
  VenenoScene,
} from "./scenes/StoryScenes";
import { Timeline } from "./timeline";

export type JaneProps = { timeline: Timeline | null };

const SCENES: Record<BeatId, React.FC<{ duration: number }>> = {
  huerfana: HuerfanaScene,
  nombre: NombreScene,
  enfermera: EnfermeraScene,
  veneno: VenenoScene,
  davis: DavisScene,
  arresto: ArrestoScene,
  encierro: EncierroScene,
  cierre: CierreScene,
};

const Sfx: React.FC<{ src: string; at: number; volume?: number }> = ({ src, at, volume = 0.6 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={FPS * 3} layout="none" name={`sfx ${src}`}>
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

export const JaneVideo: React.FC<JaneProps> = ({ timeline }) => {
  const frame = useCurrentFrame();
  if (!timeline) return null;
  const t = timeline;
  const dropAt = t.hookFrames;
  const storyAt = t.storyStart;

  // velocidad de las estrellas de fondo (lento en la historia)
  const travel = frame * 0.004;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      {/* ---------- FONDO GLOBAL ---------- */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${C.bg1}, ${C.bg0} 75%)` }} />
      <Starfield travel={travel} opacity={0.5} />

      {/* ---------- GANCHO ---------- */}
      <Sequence name="Gancho" durationInFrames={t.hookFrames}>
        <HookScene duration={t.hookFrames} />
        <Captions text={HOOK_TEXT} durationInFrames={t.hookFrames - 6} />
      </Sequence>

      {/* ---------- DROP DE LA CANCIÓN ---------- */}
      <Sequence name="Drop JANE" from={dropAt} durationInFrames={t.songFrames}>
        <SongDrop
          duration={t.songFrames}
          songSrc={t.hasSong ? AUDIO.song : null}
          songOffsetSec={SONG_DROP_START_SEC}
        />
      </Sequence>

      {/* ---------- HISTORIA ---------- */}
      {t.beats.map((b) => {
        const Scene = SCENES[b.id];
        return (
          <Sequence key={b.id} name={b.id} from={storyAt + b.from} durationInFrames={b.duration}>
            <Scene duration={b.duration} />
            <Captions text={b.text} durationInFrames={b.duration} />
          </Sequence>
        );
      })}

      <FilmLook />

      {/* fundido final */}
      <AbsoluteFill
        style={{
          backgroundColor: "#000",
          opacity: interpolate(frame, [t.total - 12, t.total], [0, 1], clamp),
        }}
      />

      {/* ================= AUDIO ================= */}
      {t.hasHook && (
        <Sequence name="Voz gancho" durationInFrames={t.hookFrames} layout="none">
          <Audio src={staticFile(AUDIO.hook)} />
        </Sequence>
      )}
      {t.hasSong && (
        <Sequence name="Canción Jane" from={dropAt} layout="none">
          <Audio
            src={staticFile(AUDIO.song)}
            trimBefore={Math.round(SONG_DROP_START_SEC * FPS)}
            volume={(f) =>
              interpolate(
                f,
                [0, t.songFrames - 10, t.songFrames + 15, t.songFrames + t.storyFrames - 45, t.songFrames + t.storyFrames],
                [1, 1, MUSIC_BED_VOLUME, MUSIC_BED_VOLUME, 0],
                clamp,
              )
            }
          />
        </Sequence>
      )}
      {t.hasStory && (
        <Sequence name="Voz historia" from={storyAt} layout="none">
          <Audio src={staticFile(AUDIO.story)} />
        </Sequence>
      )}

      {/* efectos de sonido */}
      <Sfx src="boom.wav" at={Math.round(t.hookFrames * 0.3)} volume={0.6} />
      <Sfx src="boom.wav" at={Math.round(t.hookFrames * 0.6)} volume={0.7} />
      <Sfx src="riser.wav" at={dropAt - 75} volume={0.35} />
      <Sfx src="boom.wav" at={dropAt} volume={0.9} />
      {t.beats.map((b, i) => (
        <React.Fragment key={b.id}>
          <Sfx src="whoosh.wav" at={storyAt + b.from - 8} volume={i === 0 ? 0.5 : 0.35} />
          {b.id === "nombre" && <Sfx src="whoosh.wav" at={storyAt + b.from + Math.round(b.duration * 0.55)} volume={0.4} />}
          {b.id === "veneno" && <Sfx src="boom.wav" at={storyAt + b.from + Math.round(b.duration * 0.25)} volume={0.45} />}
          {b.id === "davis" &&
            [0.45, 0.58, 0.7, 0.82].map((f) => (
              <Sfx key={f} src="tick.wav" at={storyAt + b.from + Math.round(b.duration * f)} volume={0.5} />
            ))}
          {b.id === "arresto" && <Sfx src="boom.wav" at={storyAt + b.from + Math.round(b.duration * 0.42) + 30} volume={0.55} />}
          {b.id === "encierro" && <Sfx src="snare.wav" at={storyAt + b.from + Math.round(b.duration * 0.45) + 14} volume={0.6} />}
          {b.id === "encierro" && <Sfx src="boom.wav" at={storyAt + b.from + Math.round(b.duration * 0.45) + 14} volume={0.5} />}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
