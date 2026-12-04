import React from "react";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type Pulse = { bass: number; spectrum: number[] };

const fakePulse = (frame: number, fps: number): Pulse => {
  // ~128 BPM de respaldo cuando todavía no hay canción
  const beatLen = (60 / 128) * fps;
  const ph = (frame % beatLen) / beatLen;
  const bass = Math.pow(1 - ph, 3);
  const spectrum = new Array(64).fill(0).map((_, i) => {
    const v = 0.5 + 0.5 * Math.sin(frame * 0.4 + i * 0.7) * Math.cos(i * 0.31 + frame * 0.13);
    return Math.max(0, v * (1 - i / 80) * (0.4 + bass * 0.6));
  });
  return { bass, spectrum };
};

const RealPulse: React.FC<{
  src: string;
  offsetSec: number;
  children: (p: Pulse) => React.ReactNode;
}> = ({ src, offsetSec, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioFrame = frame + Math.round(offsetSec * fps);
  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(src),
    frame: audioFrame,
    fps,
    windowInSeconds: 10,
  });
  if (!audioData) return <>{children(fakePulse(frame, fps))}</>;
  const raw = visualizeAudio({
    fps,
    frame: audioFrame,
    audioData,
    numberOfSamples: 128,
    optimizeFor: "speed",
    dataOffsetInSeconds,
  });
  const scaled = raw.map((v) => {
    const db = 20 * Math.log10(Math.max(v, 1e-6));
    return Math.min(1, Math.max(0, (db + 90) / 60));
  });
  const bass = scaled.slice(0, 8).reduce((a, b) => a + b, 0) / 8;
  return <>{children({ bass: Math.pow(bass, 2), spectrum: scaled.slice(0, 64) })}</>;
};

/** Da intensidad de bajos + espectro de la canción (o un pulso falso si no hay audio) */
export const AudioPulse: React.FC<{
  src: string | null;
  offsetSec: number;
  children: (p: Pulse) => React.ReactNode;
}> = ({ src, offsetSec, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!src) return <>{children(fakePulse(frame, fps))}</>;
  return (
    <RealPulse src={src} offsetSec={offsetSec}>
      {children}
    </RealPulse>
  );
};
