import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { getStaticFiles, staticFile } from "remotion";
import {
  AUDIO,
  BEAT_STARTS_SEC,
  BeatId,
  DEFAULT_HOOK_SEC,
  FPS,
  HOOK_TEXT,
  SONG_DROP_DURATION_SEC,
  STORY_BEATS,
  WORDS_PER_SEC,
  wordCount,
} from "./config";

export type Beat = { id: BeatId; text: string; from: number; duration: number };

export type Timeline = {
  hasHook: boolean;
  hasSong: boolean;
  hasStory: boolean;
  hookFrames: number; // duración del gancho (voz + respiro)
  songFrames: number; // duración del drop de la canción
  storyFrames: number; // duración de la historia
  storyStart: number;
  beats: Beat[]; // frames relativos al inicio de la historia
  total: number;
};

const exists = (path: string) =>
  getStaticFiles().some((f) => f.name === path);

const duration = async (path: string): Promise<number | null> => {
  if (!exists(path)) return null;
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(staticFile(path)),
  });
  return input.computeDuration();
};

export const buildTimeline = async (): Promise<Timeline> => {
  const [hookSec, storySec] = await Promise.all([
    duration(AUDIO.hook),
    duration(AUDIO.story),
  ]);
  const hasSong = exists(AUDIO.song);

  const hookFrames = Math.ceil(
    ((hookSec ?? DEFAULT_HOOK_SEC) + 0.15) * FPS,
  );
  const songFrames = Math.round(SONG_DROP_DURATION_SEC * FPS);
  const totalWords = STORY_BEATS.reduce((s, b) => s + wordCount(b.text), 0);
  const storyFrames = Math.ceil(
    ((storySec ?? totalWords / WORDS_PER_SEC) + 1.2) * FPS,
  );

  let starts: number[];
  if (BEAT_STARTS_SEC && BEAT_STARTS_SEC.length === STORY_BEATS.length) {
    starts = BEAT_STARTS_SEC.map((s) => Math.round(s * FPS));
  } else {
    let acc = 0;
    starts = STORY_BEATS.map((b) => {
      const st = acc;
      acc += (wordCount(b.text) / totalWords) * storyFrames;
      return Math.round(st);
    });
  }
  starts[0] = 0;

  const beats: Beat[] = STORY_BEATS.map((b, i) => {
    const end = i === STORY_BEATS.length - 1 ? storyFrames : starts[i + 1];
    return { ...b, from: starts[i], duration: end - starts[i] };
  });

  return {
    hasHook: hookSec !== null,
    hasSong,
    hasStory: storySec !== null,
    hookFrames,
    songFrames,
    storyFrames,
    storyStart: hookFrames + songFrames,
    beats,
    total: hookFrames + songFrames + storyFrames,
  };
};

export const HOOK_WORDS = HOOK_TEXT;
