import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ANTON,
  C,
  ChromaText,
  EASE_OUT,
  Flash,
  MONO,
  Spotlight,
  Tag,
  clamp,
  hit,
  shake,
} from "../components/fx";
import { Person, RedX, Vinyl } from "../components/shapes";

/**
 * GANCHO: "En 1978 esta banda se desmoronó en plena gira. Perdió a sus dos
 * cantantes… y a su baterista. Todos la daban por muerta. Hasta que sonó esto."
 */
export const HookScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const D = duration;
  // fases proporcionales al guion
  const p2 = Math.round(D * 0.36);
  const p3 = Math.round(D * 0.66);
  const p4 = Math.round(D * 0.8);

  const yearSpring = spring({ frame: frame - 3, fps, config: { damping: 9, mass: 0.7 } });
  const flicker = frame < p2 ? (Math.sin(frame * 2.3) > 0.6 ? 0.35 : 0.85) : 0.6;

  // cámara: push-in lento y luego zoom brutal hacia el vinilo
  const camScale = interpolate(frame, [0, p4, D], [1, 1.08, 1.6], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ scale: String(camScale), translate: shake(frame, hit(frame, 3, 14) * 26 + hit(frame, p2 + 10, 8) * 14, "hk") }}>
      {/* ----------------- FASE 1: 1978 + gira que se derrumba ----------------- */}
      {frame < p2 + 6 && (
        <AbsoluteFill style={{ opacity: interpolate(frame, [p2, p2 + 6], [1, 0], clamp) }}>
          <Spotlight x={300} angle={14} opacity={flicker * 0.6} />
          <Spotlight x={780} angle={-14} opacity={flicker * 0.5} color="#ffd1a6" />
          <div
            style={{
              position: "absolute",
              top: 520,
              width: "100%",
              textAlign: "center",
              scale: String(interpolate(yearSpring, [0, 1], [3.2, 1])),
              opacity: interpolate(yearSpring, [0, 0.2], [0, 1], clamp),
            }}
          >
            <ChromaText
              split={hit(frame, 3, 18) * 22 + (frame % 37 < 2 ? 10 : 0)}
              style={{ fontFamily: ANTON, fontSize: 380, color: C.cream, lineHeight: 1 }}
            >
              1978
            </ChromaText>
          </div>
          {/* Cartel de gira que cae */}
          <div
            style={{
              position: "absolute",
              top: 1000,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              rotate: `${interpolate(frame, [p2 * 0.55, p2 * 0.8], [0, 18], { ...clamp, easing: Easing.in(Easing.quad) })}deg`,
              translate: `0px ${interpolate(frame, [p2 * 0.55, p2], [0, 900], { ...clamp, easing: Easing.in(Easing.quad) })}px`,
              opacity: interpolate(frame, [10, 20], [0, 1], clamp),
            }}
          >
            <Tag color={C.orange} style={{ fontSize: 52 }}>
              EUROPEAN TOUR ’78
            </Tag>
          </div>
        </AbsoluteFill>
      )}

      {/* ----------------- FASE 2: los tres que se van ----------------- */}
      {frame >= p2 && frame < p3 + 6 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [p2, p2 + 5, p3, p3 + 6], [0, 1, 1, 0], clamp),
          }}
        >
          <Spotlight x={220} opacity={0.45} width={420} />
          <Spotlight x={540} opacity={0.55} width={420} />
          <Spotlight x={860} opacity={0.45} width={420} />
          {[
            { x: 70, label: "VOZ", pose: "mic" as const, at: p2 + 6 },
            { x: 390, label: "VOZ", pose: "mic" as const, at: p2 + Math.round((p3 - p2) * 0.3) },
            { x: 710, label: "BATERÍA", pose: "drums" as const, at: p2 + Math.round((p3 - p2) * 0.65) },
          ].map((m, i) => {
            const x = interpolate(frame, [m.at, m.at + 12], [0, 1], clamp);
            const fade = interpolate(frame, [m.at + 10, m.at + 22], [1, 0.25], clamp);
            return (
              <div key={i} style={{ position: "absolute", left: m.x, top: 640, width: 300, textAlign: "center" }}>
                <div style={{ opacity: fade, translate: `0px ${(1 - fade) * 40}px` }}>
                  <Person size={300} color="#000" pose={m.pose} />
                </div>
                <div style={{ position: "absolute", top: 120, left: 0 }}>
                  <RedX progress={x} size={300} />
                </div>
                <div
                  style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 38,
                    color: C.red,
                    marginTop: 10,
                    opacity: x,
                    letterSpacing: 4,
                  }}
                >
                  {m.label}
                </div>
              </div>
            );
          })}
          {/* suelo del escenario */}
          <div style={{ position: "absolute", top: 1120, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, transparent, ${C.orange}, transparent)` }} />
        </AbsoluteFill>
      )}

      {/* ----------------- FASE 3: electro que se aplana ----------------- */}
      {frame >= p3 && frame < p4 + 6 && (
        <AbsoluteFill style={{ opacity: interpolate(frame, [p3, p3 + 4, p4, p4 + 6], [0, 1, 1, 0], clamp) }}>
          <EKG progress={interpolate(frame, [p3, p4], [0, 1], clamp)} />
          <div
            style={{
              position: "absolute",
              top: 560,
              width: "100%",
              textAlign: "center",
              fontFamily: ANTON,
              fontSize: 150,
              color: C.red,
              letterSpacing: 6,
              textShadow: `0 0 40px ${C.red}`,
              opacity: interpolate(frame, [p3 + 4, p3 + 10], [0, 1], clamp),
            }}
          >
            ¿FIN?
          </div>
        </AbsoluteFill>
      )}

      {/* ----------------- FASE 4: la aguja cae sobre el vinilo ----------------- */}
      {frame >= p4 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: interpolate(frame, [p4, p4 + 6], [0, 1], clamp) }}>
          <div style={{ position: "relative", translate: "0px -120px" }}>
            <Vinyl
              size={760}
              rotation={interpolate(frame, [p4, D], [0, 260], { ...clamp, easing: Easing.in(Easing.quad) })}
              label="JANE"
              sub="1979"
            />
            {/* brazo del tocadiscos */}
            <div
              style={{
                position: "absolute",
                right: -40,
                top: -60,
                width: 40,
                height: 520,
                transformOrigin: "50% 0%",
                rotate: `${interpolate(frame, [p4 + 4, p4 + 22], [-8, 24], { ...clamp, easing: EASE_OUT })}deg`,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#ccc", border: "6px solid #555" }} />
              <div style={{ width: 12, height: 440, margin: "0 auto", background: "linear-gradient(90deg,#999,#eee,#999)" }} />
              <div style={{ width: 44, height: 60, background: "#333", borderRadius: 6, marginLeft: -2 }} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Flash at={3} len={10} max={0.7} />
      <Flash at={p4} len={6} color={C.orange} max={0.4} />
      <Flash at={D - 4} len={4} max={0} />
      {/* Fundido a blanco final para el drop */}
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: interpolate(frame, [D - 5, D], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

const EKG: React.FC<{ progress: number }> = ({ progress }) => {
  const W = 1080;
  // latidos que se hacen más débiles hasta línea plana
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 6) {
    const beat = x % 300;
    const amp = interpolate(x, [0, 650, 760], [1, 0.4, 0], clamp);
    let y = 0;
    if (beat > 120 && beat < 135) y = -160 * amp;
    else if (beat >= 135 && beat < 150) y = 120 * amp;
    else if (beat >= 150 && beat < 160) y = -40 * amp;
    pts.push(`${x},${980 + y}`);
  }
  const len = 2600;
  return (
    <svg width={W} height={1920} style={{ position: "absolute" }}>
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={C.red}
        strokeWidth={8}
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - progress)}
        style={{ filter: `drop-shadow(0 0 14px ${C.red})` }}
      />
    </svg>
  );
};
