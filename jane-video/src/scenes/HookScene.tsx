import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CINZEL, ChromaText, EASE_OUT, Flash, MONO, ANTON, clamp, hit, shake } from "../components/fx";
import { Nurse, Vinyl, Candle } from "../components/shapes";

/**
 * GANCHO: "Esta canción suena a canción de amor… pero se dice que habla de una
 * enfermera que confesó treinta y un asesinatos. Escúchala."
 */
export const HookScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const D = duration;
  const p2 = Math.round(D * 0.3); // "pero se dice… enfermera"
  const p3 = Math.round(D * 0.6); // "confesó 31 asesinatos"
  const p4 = Math.round(D * 0.86); // "Escúchala"

  const camScale = interpolate(frame, [0, p4, D], [1, 1.06, 1.5], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const glitch = hit(frame, p2, 16);

  return (
    <AbsoluteFill
      style={{
        scale: String(camScale),
        translate: shake(frame, glitch * 30 + hit(frame, p3, 10) * 20, "hk"),
      }}
    >
      {/* ---------------- FASE 1: parece una canción de amor ---------------- */}
      {frame < p2 + 4 && (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #5a2440, #1a0d16 70%)" }}>
          {/* corazones flotando */}
          {new Array(16).fill(0).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: ((i * 151) % 1000) + 20,
                top: 1500 - ((frame * (2 + (i % 3)) + i * 120) % 1600),
                fontSize: 50 + (i % 4) * 24,
                color: "#ff8fb1",
                opacity: 0.35,
                rotate: `${Math.sin(frame * 0.05 + i) * 15}deg`,
              }}
            >
              ♥
            </div>
          ))}
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", translate: "0px -180px" }}>
            <Vinyl size={620} rotation={frame * 2} label="JANE!" sub="♥" labelColor="#ffb3c7" />
          </AbsoluteFill>
          <div
            style={{
              position: "absolute",
              top: 1050,
              width: "100%",
              textAlign: "center",
              fontFamily: CINZEL,
              fontWeight: 700,
              fontSize: 64,
              color: "#ffd6e2",
              opacity: interpolate(frame, [6, 16], [0, 1], clamp),
              letterSpacing: 4,
            }}
          >
            ¿una canción de amor?
          </div>
        </AbsoluteFill>
      )}

      {/* ---------------- FASE 2: la enfermera ---------------- */}
      {frame >= p2 && frame < p3 + 6 && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 45%, #2a1012, #050608 70%)",
            opacity: interpolate(frame, [p3, p3 + 6], [1, 0], clamp),
          }}
        >
          <div style={{ position: "absolute", left: 150, top: 760 }}>
            <Candle size={90} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 330,
              top: 300,
              filter: `drop-shadow(0 0 30px ${C.gold}66)`,
              opacity: interpolate(frame, [p2, p2 + 12], [0, 1], clamp),
              scale: String(interpolate(frame, [p2, p3], [0.95, 1.05])),
            }}
          >
            <Nurse size={520} color="#050608" capColor={C.cream} />
          </div>
          <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center" }}>
            <ChromaText
              split={glitch * 24 + (frame % 23 < 2 ? 8 : 0)}
              style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 96, color: C.cream, letterSpacing: 6 }}
            >
              LA ENFERMERA
            </ChromaText>
          </div>
        </AbsoluteFill>
      )}

      {/* ---------------- FASE 3: 31 ---------------- */}
      {frame >= p3 && frame < p4 + 6 && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 40%, #3a0608, #050608 75%)",
            opacity: interpolate(frame, [p3, p3 + 4, p4, p4 + 6], [0, 1, 1, 0], clamp),
          }}
        >
          <Tally progress={interpolate(frame, [p3 + 2, p4 - 2], [0, 1], clamp)} />
          <div
            style={{
              position: "absolute",
              top: 300,
              width: "100%",
              textAlign: "center",
              scale: String(interpolate(spring({ frame: frame - p3, fps, config: { damping: 9 } }), [0, 1], [3, 1])),
            }}
          >
            <ChromaText
              split={hit(frame, p3, 14) * 26}
              style={{ fontFamily: ANTON, fontSize: 420, color: C.orange, lineHeight: 1, textShadow: `0 0 60px ${C.red}` }}
            >
              31
            </ChromaText>
            <div style={{ fontFamily: MONO, fontSize: 44, color: C.cream, letterSpacing: 10 }}>ASESINATOS CONFESADOS</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ---------------- FASE 4: la aguja cae ---------------- */}
      {frame >= p4 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            background: "radial-gradient(circle at 50% 40%, #2a0a10, #050608 70%)",
            opacity: interpolate(frame, [p4, p4 + 5], [0, 1], clamp),
          }}
        >
          <div style={{ position: "relative", translate: "0px -120px" }}>
            <Vinyl
              size={760}
              rotation={interpolate(frame, [p4, D], [0, 300], { ...clamp, easing: Easing.in(Easing.quad) })}
              label="JANE!"
              sub="THE LONG FACES"
              labelColor={C.orange}
            />
            <div
              style={{
                position: "absolute",
                right: -40,
                top: -60,
                width: 40,
                height: 520,
                transformOrigin: "50% 0%",
                rotate: `${interpolate(frame, [p4 + 3, p4 + 16], [-8, 24], { ...clamp, easing: EASE_OUT })}deg`,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#ccc", border: "6px solid #555" }} />
              <div style={{ width: 12, height: 440, margin: "0 auto", background: "linear-gradient(90deg,#999,#eee,#999)" }} />
              <div style={{ width: 44, height: 60, background: "#333", borderRadius: 6, marginLeft: -2 }} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Flash at={p2} len={8} color={C.red} max={0.6} />
      <Flash at={p3} len={8} max={0.5} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: interpolate(frame, [D - 5, D], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

/** Marcas de conteo rayadas en la pared (31) */
const Tally: React.FC<{ progress: number }> = ({ progress }) => {
  const total = 31;
  const shown = Math.floor(progress * total);
  const marks: React.ReactNode[] = [];
  for (let i = 0; i < shown; i++) {
    const group = Math.floor(i / 5);
    const inGroup = i % 5;
    const gx = 110 + (group % 4) * 220;
    const gy = 950 + Math.floor(group / 4) * 190;
    if (inGroup < 4) {
      marks.push(<line key={i} x1={gx + inGroup * 32} y1={gy} x2={gx + inGroup * 32 + 6} y2={gy + 140} stroke={C.cream} strokeWidth={9} strokeLinecap="round" opacity={0.85} />);
    } else {
      marks.push(<line key={i} x1={gx - 20} y1={gy + 110} x2={gx + 130} y2={gy + 30} stroke={C.red} strokeWidth={9} strokeLinecap="round" />);
    }
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {marks}
    </svg>
  );
};
