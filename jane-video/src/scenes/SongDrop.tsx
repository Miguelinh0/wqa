import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioPulse } from "../components/AudioPulse";
import { ANTON, C, ChromaText, Flash, MONO, MONOTON, Starfield, clamp, shake } from "../components/fx";

/** EL DROP: suena "Jane..." — letras gigantes que golpean con el bajo */
export const SongDrop: React.FC<{
  duration: number;
  songSrc: string | null;
  songOffsetSec: number;
}> = ({ duration, songSrc, songOffsetSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const letters = "JANE!".split("");

  return (
    <AudioPulse src={songSrc} offsetSec={songOffsetSec}>
      {({ bass, spectrum }) => {
        const travel = frame * 0.012 + bass * 0.01;
        const exit = interpolate(frame, [duration - 8, duration], [0, 1], clamp);
        return (
          <AbsoluteFill
            style={{
              translate: shake(frame, bass * 18, "drop"),
              background: `radial-gradient(circle at 50% 45%, ${C.pink}${Math.round(
                40 + bass * 120,
              )
                .toString(16)
                .padStart(2, "0")} 0%, ${C.bg1} 45%, ${C.bg0} 100%)`,
            }}
          >
            <Starfield travel={travel} streak={0.02 + bass * 0.05} tint={C.cream} opacity={0.6} />

            {/* anillo de espectro */}
            <svg width={1080} height={1920} style={{ position: "absolute" }}>
              {spectrum.map((v, i) => {
                const a = (i / spectrum.length) * Math.PI * 2 + frame * 0.01;
                const r0 = 360 + bass * 40;
                const r1 = r0 + 30 + v * 220;
                const cx = 540;
                const cy = 860;
                return (
                  <line
                    key={i}
                    x1={cx + Math.cos(a) * r0}
                    y1={cy + Math.sin(a) * r0}
                    x2={cx + Math.cos(a) * r1}
                    y2={cy + Math.sin(a) * r1}
                    stroke={i % 3 === 0 ? C.cream : C.orange}
                    strokeWidth={12}
                    strokeLinecap="round"
                    opacity={0.85}
                  />
                );
              })}
            </svg>

            {/* JANE */}
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                translate: "0px -200px",
                scale: String((1 + bass * 0.12) * interpolate(exit, [0, 1], [1, 2.2])),
                opacity: 1 - exit,
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                {letters.map((l, i) => {
                  const s = spring({
                    frame: frame - i * 4,
                    fps,
                    config: { damping: 8, mass: 0.6 },
                  });
                  return (
                    <ChromaText
                      key={i}
                      split={bass * 16 + interpolate(s, [0, 1], [30, 0])}
                      style={{
                        fontFamily: MONOTON,
                        fontSize: 215,
                        color: C.cream,
                        lineHeight: 1,
                        scale: String(interpolate(s, [0, 1], [4, 1])),
                        opacity: interpolate(s, [0, 0.15], [0, 1], clamp),
                        textShadow: `0 0 ${20 + bass * 60}px ${C.red}, 0 0 80px ${C.pink}`,
                      }}
                    >
                      {l}
                    </ChromaText>
                  );
                })}
              </div>
            </AbsoluteFill>

            {/* créditos */}
            <div
              style={{
                position: "absolute",
                top: 1380,
                width: "100%",
                textAlign: "center",
                opacity: interpolate(frame, [24, 36], [0, 1], clamp) * (1 - exit),
                translate: `0px ${interpolate(frame, [24, 40], [40, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px`,
              }}
            >
              <div style={{ fontFamily: ANTON, fontSize: 96, color: C.cream, letterSpacing: 4 }}>
                THE LONG FACES
              </div>
              <div style={{ fontFamily: MONO, fontSize: 40, color: C.orange, letterSpacing: 10, marginTop: 10 }}>
                · 2018 ·
              </div>
            </div>

            <Flash at={0} len={14} max={1} />
          </AbsoluteFill>
        );
      }}
    </AudioPulse>
  );
};
