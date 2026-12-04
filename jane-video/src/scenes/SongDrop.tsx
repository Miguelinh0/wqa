import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { AudioPulse } from "../components/AudioPulse";
import { ANTON, C, Flash, MONO, Starfield, clamp } from "../components/fx";
import { LedSign } from "../components/LedSign";

/** EL DROP: suena "Jane..." — letras gigantes que golpean con el bajo */
export const SongDrop: React.FC<{
  duration: number;
  songSrc: string | null;
  songOffsetSec: number;
}> = ({ duration, songSrc, songOffsetSec }) => {
  const frame = useCurrentFrame();

  return (
    <AudioPulse src={songSrc} offsetSec={songOffsetSec}>
      {({ bass, spectrum }) => {
        const travel = frame * 0.006;
        const exit = interpolate(frame, [duration - 8, duration], [0, 1], clamp);
        return (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 45%, ${C.pink}${Math.round(
                40 + bass * 60,
              )
                .toString(16)
                .padStart(2, "0")} 0%, ${C.bg1} 45%, ${C.bg0} 100%)`,
            }}
          >
            <Starfield travel={travel} tint={C.cream} opacity={0.5} />

            {/* anillo de espectro */}
            <svg width={1080} height={1920} style={{ position: "absolute" }}>
              {spectrum.map((v, i) => {
                const a = (i / spectrum.length) * Math.PI * 2 + frame * 0.01;
                const r0 = 420 + bass * 40;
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

            {/* JANE! — letrero LED fijo: no se mueve, solo parpadea */}
            <div style={{ position: "absolute", top: 860 - 135, width: "100%", opacity: 1 - exit }}>
              <LedSign text="JANE!" frame={frame} fontSize={250} boost={bass} />
            </div>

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
