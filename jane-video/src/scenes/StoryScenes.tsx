import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ANTON,
  C,
  ChromaText,
  EASE_OUT,
  Flash,
  MARKER,
  MONO,
  MONOTON,
  MONTSERRAT,
  Spotlight,
  Tag,
  clamp,
  hit,
  shake,
} from "../components/fx";
import { NameCard, Person, Reel, RotaryPhone, Vinyl } from "../components/shapes";

type P = { duration: number };

const useSp = (delay: number, damping = 13, mass = 0.7) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass } });
};

/** Entrada/salida con zoom + desenfoque y empuje lento de cámara */
export const SceneWrap: React.FC<{ duration: number; children: React.ReactNode; bg?: string }> = ({
  duration,
  children,
  bg,
}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [0, 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const outP = interpolate(frame, [duration - 7, duration], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const push = interpolate(frame, [0, duration], [1, 1.07]);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill
        style={{
          scale: String(push * interpolate(inP, [0, 1], [1.25, 1]) * interpolate(outP, [0, 1], [1, 1.4])),
          filter: `blur(${(1 - inP) * 24 + outP * 30}px)`,
          opacity: inP * (1 - outP * 0.8),
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Title: React.FC<{ children: React.ReactNode; top: number; delay?: number; size?: number; color?: string }> = ({
  children,
  top,
  delay = 0,
  size = 120,
  color = C.cream,
}) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 11);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        opacity: interpolate(s, [0, 0.2], [0, 1], clamp),
        scale: String(interpolate(s, [0, 1], [1.8, 1])),
      }}
    >
      <ChromaText
        split={hit(frame, delay, 14) * 18}
        style={{ fontFamily: ANTON, fontSize: size, color, lineHeight: 1.02, textTransform: "uppercase" }}
      >
        {children}
      </ChromaText>
    </div>
  );
};

// =====================================================================
// 1. LA CAÍDA — el afiche de la gira se rompe, las dos voces se van
// =====================================================================
export const CaidaScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const rip = Math.round(D * 0.42);
  const ripP = interpolate(frame, [rip, rip + 18], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const fall = (at: number) =>
    interpolate(frame, [at, at + 30], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const a1 = Math.round(D * 0.6);
  const a2 = Math.round(D * 0.72);
  const poster = (
    <div
      style={{
        width: 760,
        height: 980,
        background: `linear-gradient(160deg, ${C.orange}, ${C.pink} 60%, #5b1a8a)`,
        borderRadius: 8,
        boxShadow: "0 40px 120px rgba(0,0,0,0.7)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "60px 40px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontFamily: MONO, fontSize: 40, color: "#1a0b2e", letterSpacing: 8 }}>EUROPEAN TOUR</div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 130, color: "#1a0b2e", lineHeight: 0.95 }}>JEFFERSON</div>
        <div style={{ fontFamily: ANTON, fontSize: 130, color: C.cream, lineHeight: 0.95 }}>STARSHIP</div>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        <Person size={150} color="#1a0b2e" pose="mic" />
        <Person size={150} color="#1a0b2e" pose="guitar" />
        <Person size={150} color="#1a0b2e" pose="mic" />
      </div>
      <div style={{ fontFamily: ANTON, fontSize: 90, color: "#1a0b2e" }}>1978</div>
    </div>
  );
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ translate: shake(frame, hit(frame, rip, 14) * 30, "cd") }}>
        <Spotlight x={540} opacity={0.35} width={900} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", translate: "0px -140px" }}>
          <div style={{ position: "relative", width: 760, height: 980 }}>
            {/* mitad izquierda */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                clipPath: "polygon(0 0, 52% 0, 46% 18%, 54% 35%, 45% 52%, 53% 70%, 47% 85%, 51% 100%, 0 100%)",
                translate: `${-ripP * 260}px ${ripP * 120}px`,
                rotate: `${-ripP * 14}deg`,
                transformOrigin: "50% 100%",
              }}
            >
              {poster}
            </div>
            {/* mitad derecha */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                clipPath: "polygon(52% 0, 100% 0, 100% 100%, 51% 100%, 47% 85%, 53% 70%, 45% 52%, 54% 35%, 46% 18%)",
                translate: `${ripP * 260}px ${ripP * 120}px`,
                rotate: `${ripP * 14}deg`,
                transformOrigin: "50% 100%",
              }}
            >
              {poster}
            </div>
          </div>
        </AbsoluteFill>
        {/* las dos voces que caen */}
        {[
          { name: "GRACE SLICK", at: a1, x: 90, rot: -1 },
          { name: "MARTY BALIN", at: a2, x: 560, rot: 1 },
        ].map((v) => {
          const s = interpolate(frame, [v.at - 12, v.at], [0, 1], { ...clamp, easing: EASE_OUT });
          const f = fall(v.at + 8);
          return (
            <div
              key={v.name}
              style={{
                position: "absolute",
                left: v.x,
                top: 520,
                opacity: s,
                scale: String(interpolate(s, [0, 1], [0.6, 1])),
                translate: `0px ${f * 1400}px`,
                rotate: `${v.rot * f * 40}deg`,
              }}
            >
              <NameCard name={v.name} role="se va ✕" color={C.red} style={{ padding: "16px 24px" }} />
            </div>
          );
        })}
      </AbsoluteFill>
      <Flash at={rip} len={8} max={0.6} />
    </SceneWrap>
  );
};

// =====================================================================
// 2. LA LLAMADA — Kantner llama a Mickey Thomas
// =====================================================================
export const LlamadaScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const pick = Math.round(D * 0.3);
  const lift = interpolate(frame, [pick, pick + 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const ringing = frame < pick;
  const cardB = Math.round(D * 0.42);
  const vinylAt = Math.round(D * 0.62);
  const line = interpolate(frame, [pick + 4, cardB], [0, 1], { ...clamp, easing: EASE_OUT });
  const sB = useSp(cardB, 12);
  const sV = useSp(vinylAt, 14);
  const sA = useSp(4, 12);
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, #3a0f2a, transparent 70%)` }} />
      {/* teléfono */}
      <div
        style={{
          position: "absolute",
          left: 340,
          top: 230,
          translate: ringing ? shake(frame, 7, "ph") : "0px 0px",
          scale: String(interpolate(frame, [vinylAt - 6, vinylAt + 6], [1, 0.7], clamp)),
          opacity: interpolate(frame, [vinylAt, vinylAt + 10], [1, 0], clamp),
        }}
      >
        <RotaryPhone size={400} lift={lift} />
        {ringing &&
          [0, 1, 2].map((i) => {
            const r = ((frame + i * 6) % 18) / 18;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 200 - 150 - r * 160,
                  top: 200 - 150 - r * 160,
                  width: 300 + r * 320,
                  height: 300 + r * 320,
                  borderRadius: "50%",
                  border: `6px solid ${C.orange}`,
                  opacity: 1 - r,
                }}
              />
            );
          })}
      </div>
      {/* tarjetas conectadas */}
      <div style={{ position: "absolute", left: 80, top: 720, opacity: sA, translate: `${(1 - sA) * -300}px 0px` }}>
        <NameCard name="Paul Kantner" role="llama" color={C.cyan} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <path
          d="M 300 900 C 300 1050, 780 980, 760 1130"
          fill="none"
          stroke={C.orange}
          strokeWidth={8}
          strokeDasharray="1000"
          strokeDashoffset={1000 * (1 - line)}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 10px ${C.orange})` }}
        />
      </svg>
      <div style={{ position: "absolute", right: 80, top: 1130, opacity: sB, scale: String(interpolate(sB, [0, 1], [0.5, 1])) }}>
        <NameCard name="Mickey Thomas" role="nueva voz" color={C.orange} />
      </div>
      {/* vinilo de su hit */}
      <div
        style={{
          position: "absolute",
          left: 290,
          top: 160,
          opacity: sV,
          scale: String(interpolate(sV, [0, 1], [0.3, 1])),
          rotate: `${interpolate(sV, [0, 1], [-90, 0])}deg`,
        }}
      >
        <Vinyl
          size={500}
          rotation={frame * 4}
          label="FOOLED AROUND AND FELL IN LOVE"
          sub="1976"
          labelColor={C.cyan}
        />
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 3. LA BANDA — batería (Dunbar) + guitarra (Chaquico)
// =====================================================================
export const BandaScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const half = Math.round(D * 0.5);
  const beatLen = 14;
  const drumHit = frame < half ? hit(frame % beatLen, 0, 10) : 0;
  const sD = useSp(2, 12);
  const sG = useSp(half, 12);
  const bolt = interpolate(frame, [half + 4, half + 18], [0, 1], { ...clamp, easing: EASE_OUT });
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ translate: shake(frame, drumHit * 10 + hit(frame, half + 4, 12) * 24, "bd") }}>
        {/* PARTE 1: batería */}
        <AbsoluteFill style={{ opacity: interpolate(frame, [half - 6, half + 2], [1, 0], clamp) }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 540 - (180 + i * 110) - drumHit * 30,
                top: 620 - (180 + i * 110) - drumHit * 30,
                width: (180 + i * 110) * 2 + drumHit * 60,
                height: (180 + i * 110) * 2 + drumHit * 60,
                borderRadius: "50%",
                border: `${10 - i * 2}px solid ${i % 2 ? C.cyan : C.orange}`,
                opacity: 0.25 + drumHit * 0.6 - i * 0.04,
              }}
            />
          ))}
          <div style={{ position: "absolute", left: 140, top: 220, width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${C.cyan}${drumHit > 0.3 ? "77" : "44"}, transparent 65%)` }} />
          <div style={{ position: "absolute", left: 340, top: 420, scale: String(1 + drumHit * 0.06), filter: `drop-shadow(0 0 18px ${C.cyan}) drop-shadow(0 0 4px #fff)` }}>
            <Person size={400} color="#0a0410" pose="drums" />
          </div>
          <div
            style={{
              position: "absolute",
              left: 80,
              right: 80,
              top: 1060,
              display: "flex",
              justifyContent: "center",
              opacity: sD,
              translate: `0px ${(1 - sD) * 120}px`,
            }}
          >
            <NameCard name="Aynsley Dunbar" role="batería · ex-Journey" color={C.cyan} />
          </div>
        </AbsoluteFill>

        {/* PARTE 2: guitarra / rayo */}
        {frame >= half - 2 && (
          <AbsoluteFill>
            <svg width={1080} height={1920} style={{ position: "absolute" }}>
              <path
                d="M 620 120 L 420 640 L 600 640 L 380 1180"
                fill="none"
                stroke={C.gold}
                strokeWidth={34}
                strokeLinejoin="miter"
                strokeDasharray="1600"
                strokeDashoffset={1600 * (1 - bolt)}
                style={{ filter: `drop-shadow(0 0 40px ${C.orange}) drop-shadow(0 0 12px #fff)` }}
              />
              {/* onda de la guitarra */}
              <path
                d={(() => {
                  let d = "M 0 860";
                  for (let x = 0; x <= 1080; x += 12) {
                    const env = Math.sin((x / 1080) * Math.PI);
                    d += ` L ${x} ${860 + Math.sin(x * 0.05 + frame * 0.9) * 90 * env * bolt + Math.sin(x * 0.17 - frame * 1.3) * 30 * env * bolt}`;
                  }
                  return d;
                })()}
                fill="none"
                stroke={C.pink}
                strokeWidth={6}
                opacity={0.9}
              />
            </svg>
            <div style={{ position: "absolute", left: 110, top: 240, width: 860, height: 860, borderRadius: "50%", background: `radial-gradient(circle, ${C.gold}66, transparent 65%)`, opacity: bolt }} />
            <div style={{ position: "absolute", left: 300, top: 380, opacity: bolt, filter: `drop-shadow(0 0 18px ${C.gold}) drop-shadow(0 0 4px #fff)` }}>
              <Person size={420} color="#0a0410" pose="guitar" />
            </div>
            <div
              style={{
                position: "absolute",
                left: 80,
                right: 80,
                top: 1100,
                display: "flex",
                justifyContent: "center",
                opacity: sG,
                scale: String(interpolate(sG, [0, 1], [1.6, 1])),
              }}
            >
              <NameCard name="Craig Chaquico" role="guitarra" color={C.gold} />
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
      <Flash at={half + 4} len={8} color={C.gold} max={0.7} />
    </SceneWrap>
  );
};

// =====================================================================
// 4. EL ESTUDIO — junio 1979, consola, cinta y "Jane" escrita a mano
// =====================================================================
export const EstudioScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const sTag = useSp(2, 12);
  const noteAt = Math.round(D * 0.55);
  const sNote = useSp(noteAt, 15);
  const write = interpolate(frame, [noteAt + 8, noteAt + 34], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #120818, #24102a)" }} />
      <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center", opacity: sTag, scale: String(interpolate(sTag, [0, 1], [1.5, 1])) }}>
        <Tag color={C.red} style={{ fontSize: 46 }}>● REC · JUNIO 1979</Tag>
      </div>
      {/* carretes */}
      <div style={{ position: "absolute", top: 320, left: 150 }}>
        <Reel size={330} rotation={frame * 6} />
      </div>
      <div style={{ position: "absolute", top: 320, right: 150 }}>
        <Reel size={330} rotation={frame * 6 + 40} />
      </div>
      <div style={{ position: "absolute", top: 640, left: 315, width: 450, height: 6, background: "#5a3a20" }} />
      {/* consola */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 70,
          right: 70,
          height: 520,
          background: "linear-gradient(180deg,#2d2235,#17101c)",
          borderRadius: 24,
          border: "3px solid #4b3a55",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          padding: "30px 20px",
          boxSizing: "border-box",
        }}
      >
        {new Array(10).fill(0).map((_, i) => {
          const v = 0.5 + 0.45 * Math.sin(frame * 0.12 + i * 1.3) * Math.cos(frame * 0.05 + i);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              {/* VU */}
              <div style={{ width: 36, height: 200, background: "#0a060c", borderRadius: 6, display: "flex", flexDirection: "column-reverse", padding: 3, boxSizing: "border-box", gap: 3 }}>
                {new Array(12).fill(0).map((__, j) => (
                  <div
                    key={j}
                    style={{
                      height: 13,
                      borderRadius: 2,
                      background: j > 9 ? C.red : j > 6 ? C.gold : "#3ddc84",
                      opacity: j / 12 < v ? 1 : 0.12,
                    }}
                  />
                ))}
              </div>
              {/* fader */}
              <div style={{ width: 10, height: 190, background: "#000", position: "relative", borderRadius: 4 }}>
                <div style={{ position: "absolute", left: -20, width: 50, height: 28, background: "#ddd", borderRadius: 4, top: (1 - v) * 160 }} />
              </div>
            </div>
          );
        })}
      </div>
      {/* hoja con "Jane" */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 520,
          width: 780,
          height: 620,
          background: "#fbf4e2",
          backgroundImage: "repeating-linear-gradient(180deg, transparent 0, transparent 58px, #b7c8e8 60px)",
          borderRadius: 6,
          boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
          rotate: `${interpolate(sNote, [0, 1], [18, -4])}deg`,
          translate: `0px ${interpolate(sNote, [0, 1], [1400, 0])}px`,
          padding: 50,
          boxSizing: "border-box",
        }}
      >
        <svg width={680} height={300} style={{ overflow: "visible" }}>
          <text
            x={40}
            y={230}
            fontFamily={MARKER}
            fontSize={230}
            fill="none"
            stroke="#1a2a8a"
            strokeWidth={5}
            strokeDasharray={1500}
            strokeDashoffset={1500 * (1 - write)}
          >
            Jane
          </text>
          <text x={40} y={230} fontFamily={MARKER} fontSize={230} fill="#1a2a8a" opacity={interpolate(write, [0.7, 1], [0, 1], clamp)}>
            Jane
          </text>
        </svg>
        <div style={{ fontFamily: MARKER, fontSize: 48, color: "#1a2a8a", marginTop: 40, opacity: interpolate(write, [0.8, 1], [0, 1], clamp) }}>
          — Freiberg &amp; McPherson
        </div>
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 5. EL SECRETO — Jane no se llamaba Jane
// =====================================================================
export const SecretoScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const strikeAt = Math.round(D * 0.55);
  const strike = interpolate(frame, [strikeAt, strikeAt + 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const sBadge = useSp(2, 10);
  const sQuote = useSp(strikeAt + 14, 14);
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #2b0d3d, ${C.bg0} 75%)` }} />
      {/* signos de pregunta flotando */}
      {new Array(14).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ((i * 137) % 980) + 20,
            top: 1700 - ((frame * (1.5 + (i % 4)) + i * 160) % 1900),
            fontFamily: ANTON,
            fontSize: 60 + (i % 5) * 30,
            color: i % 2 ? C.pink : C.cyan,
            opacity: 0.25,
            rotate: `${(i % 7) * 8 - 24}deg`,
          }}
        >
          ?
        </div>
      ))}
      {/* etiqueta "HELLO my name is" */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 380,
          width: 840,
          borderRadius: 40,
          overflow: "hidden",
          background: "#fff",
          boxShadow: "0 40px 120px rgba(0,0,0,0.7)",
          rotate: `${interpolate(sBadge, [0, 1], [-30, -3])}deg`,
          scale: String(interpolate(sBadge, [0, 1], [0.2, 1]) + hit(frame, strikeAt, 10) * 0.05),
          translate: shake(frame, hit(frame, strikeAt, 10) * 20, "sc"),
        }}
      >
        <div style={{ background: C.red, padding: "26px 0 18px", textAlign: "center" }}>
          <div style={{ fontFamily: ANTON, fontSize: 120, color: "#fff", lineHeight: 1 }}>HELLO</div>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 40, color: "#fff", letterSpacing: 2 }}>my name is</div>
        </div>
        <div style={{ height: 340, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ fontFamily: MARKER, fontSize: 210, color: "#111" }}>Jane</div>
          <svg width={840} height={340} style={{ position: "absolute", left: 0, top: 0 }}>
            <path
              d="M 150 190 Q 420 150 700 175"
              stroke={C.red}
              strokeWidth={30}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={600}
              strokeDashoffset={600 * (1 - strike)}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              right: 40,
              top: 20,
              fontFamily: MARKER,
              fontSize: 120,
              color: C.red,
              opacity: strike,
              rotate: "12deg",
              scale: String(interpolate(strike, [0, 1], [2, 1])),
            }}
          >
            ???
          </div>
        </div>
      </div>
      {/* cita */}
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 1010,
          textAlign: "center",
          opacity: sQuote,
          translate: `0px ${(1 - sQuote) * 60}px`,
        }}
      >
        <div style={{ fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 56, color: C.cream, lineHeight: 1.2 }}>
          Una exnovia… <span style={{ color: C.orange }}>que no se llamaba Jane</span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 34, color: C.cyan, marginTop: 18 }}>— según David Freiberg</div>
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 6. EL ÉXITO — Freedom at Point Zero y el #14 del Billboard
// =====================================================================
export const ExitoScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const chartAt = Math.round(D * 0.3);
  const climb = interpolate(frame, [chartAt, chartAt + 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const rank = Math.round(interpolate(climb, [0, 1], [100, 14]));
  const sAlbum = useSp(2, 14);
  const done = frame >= chartAt + 50;
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, #1b0830, #0b0414)` }} />
      {/* portada abstracta (no es la portada real) */}
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 150,
          width: 600,
          height: 600,
          borderRadius: 8,
          overflow: "hidden",
          background: "linear-gradient(180deg,#05010a,#1e0b3a)",
          boxShadow: `0 0 80px ${C.pink}55, 0 40px 100px rgba(0,0,0,0.8)`,
          scale: String(interpolate(sAlbum, [0, 1], [0.4, 1]) * interpolate(climb, [0, 1], [1, 0.72])),
          translate: `0px ${interpolate(climb, [0, 1], [0, -90])}px`,
          rotate: `${interpolate(sAlbum, [0, 1], [-12, 0])}deg`,
        }}
      >
        <div style={{ position: "absolute", left: 120, top: 170, width: 360, height: 360, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, ${C.orange}, ${C.pink} 50%, #2a0a4a 80%)`, rotate: `${frame * 0.5}deg` }} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 330, height: 6, background: C.cream, rotate: "-14deg", boxShadow: `0 0 20px ${C.cream}` }} />
        <div style={{ position: "absolute", bottom: 30, width: "100%", textAlign: "center", fontFamily: ANTON, fontSize: 56, color: C.cream, lineHeight: 1 }}>
          FREEDOM AT POINT ZERO
        </div>
      </div>
      {/* contador del chart */}
      <div style={{ position: "absolute", top: 760, width: "100%", textAlign: "center", opacity: interpolate(frame, [chartAt - 4, chartAt + 4], [0, 1], clamp) }}>
        <div style={{ fontFamily: MONO, fontSize: 40, color: C.cyan, letterSpacing: 6 }}>BILLBOARD HOT 100</div>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: done ? 330 : 300,
            color: done ? C.gold : C.cream,
            lineHeight: 1,
            textShadow: done ? `0 0 60px ${C.gold}` : "none",
            scale: String(1 + hit(frame, chartAt + 50, 12) * 0.25),
          }}
        >
          #{rank}
        </div>
        {/* barras subiendo */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 16, height: 170, marginTop: 10 }}>
          {new Array(9).fill(0).map((_, i) => (
            <div
              key={i}
              style={{
                width: 60,
                height: interpolate(climb, [0, 1], [10, 30 + i * 16]) ,
                background: i === 8 ? C.gold : `${C.orange}${i % 2 ? "aa" : "66"}`,
                borderRadius: 6,
              }}
            />
          ))}
        </div>
      </div>
      {/* chispas */}
      {done &&
        new Array(30).fill(0).map((_, i) => {
          const t = frame - (chartAt + 50);
          const a = (i / 30) * Math.PI * 2;
          const r = t * (14 + (i % 5) * 4);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 540 + Math.cos(a) * r,
                top: 950 + Math.sin(a) * r + t * t * 0.3,
                width: 14,
                height: 14,
                borderRadius: 3,
                background: i % 3 ? C.gold : C.pink,
                opacity: interpolate(t, [0, 35], [1, 0], clamp),
                rotate: `${t * 20 + i * 30}deg`,
              }}
            />
          );
        })}
      <Flash at={chartAt + 50} len={10} color={C.gold} max={0.5} />
    </SceneWrap>
  );
};

// =====================================================================
// 7. EL LEGADO — línea de tiempo
// =====================================================================
const LEGACY = [
  { year: "2001", what: "Película", name: "Wet Hot American Summer", color: C.orange },
  { year: "2009", what: "Videojuego", name: "GTA IV: The Lost and Damned", color: C.pink },
  { year: "2015", what: "Videojuego", name: "Rock Band 4", color: C.cyan },
  { year: "2022", what: "Lucha libre", name: "Entrada de Orange Cassidy", color: C.gold },
];

export const LegadoScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = (D * 0.82) / LEGACY.length;
  const lineP = interpolate(frame, [0, D * 0.85], [0, 1], clamp);
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg0}, #160a26)` }} />
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center" }}>
        <Title top={0} size={110}>sigue sonando</Title>
      </div>
      {/* línea vertical */}
      <div style={{ position: "absolute", left: 150, top: 360, width: 8, height: 1000 * lineP, background: `linear-gradient(180deg, ${C.orange}, ${C.gold})`, borderRadius: 4, boxShadow: `0 0 20px ${C.orange}` }} />
      {LEGACY.map((l, i) => {
        const at = Math.round(i * step + 6);
        const s = spring({ frame: frame - at, fps, config: { damping: 13, mass: 0.7 } });
        return (
          <div key={l.year} style={{ position: "absolute", left: 120, top: 380 + i * 250, display: "flex", alignItems: "center", gap: 40, opacity: interpolate(s, [0, 0.2], [0, 1], clamp) }}>
            <div style={{ width: 68, height: 68, borderRadius: "50%", background: l.color, boxShadow: `0 0 30px ${l.color}`, scale: String(s) }} />
            <div
              style={{
                translate: `${interpolate(s, [0, 1], [500, 0])}px 0px`,
                background: "rgba(255,255,255,0.06)",
                borderLeft: `8px solid ${l.color}`,
                padding: "18px 30px",
                width: 720,
                borderRadius: 12,
              }}
            >
              <div style={{ fontFamily: MONO, fontSize: 32, color: l.color, letterSpacing: 3 }}>
                {l.year} · {l.what.toUpperCase()}
              </div>
              <div style={{ fontFamily: ANTON, fontSize: 64, color: C.cream, lineHeight: 1.05 }}>{l.name}</div>
            </div>
          </div>
        );
      })}
    </SceneWrap>
  );
};

// =====================================================================
// 8. CIERRE — letrero de neón y llamado a seguir
// =====================================================================
export const CierreScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // parpadeo de neón al encenderse
  const on = frame < 6 ? 0 : frame < 9 ? 1 : frame < 12 ? 0.2 : frame < 14 ? 1 : frame < 17 ? 0.3 : 1;
  const ctaAt = Math.round(D * 0.55);
  const sCta = spring({ frame: frame - ctaAt, fps, config: { damping: 9, mass: 0.6 } });
  const pulse = 1 + Math.sin((frame - ctaAt) * 0.25) * 0.04 * (frame > ctaAt + 15 ? 1 : 0);
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.pink}${on > 0.5 ? "44" : "11"}, ${C.bg0} 65%)` }} />
      {/* pared de ladrillo sutil */}
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "repeating-linear-gradient(0deg, #000 0 4px, transparent 4px 70px), repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 140px)",
        }}
      />
      <div style={{ position: "absolute", top: 420, width: "100%", textAlign: "center" }}>
        <div
          style={{
            fontFamily: MONOTON,
            fontSize: 270,
            color: on > 0.5 ? "#fff0f6" : "#4a2a3a",
            textShadow:
              on > 0.5
                ? `0 0 10px #fff, 0 0 30px ${C.pink}, 0 0 70px ${C.pink}, 0 0 140px ${C.pink}`
                : "none",
            opacity: 0.4 + on * 0.6,
          }}
        >
          JANE
        </div>
        <div
          style={{
            fontFamily: MARKER,
            fontSize: 70,
            color: C.cyan,
            marginTop: 30,
            rotate: "-4deg",
            textShadow: `0 0 20px ${C.cyan}`,
            opacity: interpolate(frame, [20, 32], [0, 1], clamp),
          }}
        >
          (que no se llamaba Jane)
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1080,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(sCta, [0, 0.2], [0, 1], clamp),
          scale: String(interpolate(sCta, [0, 1], [0.3, 1]) * pulse),
        }}
      >
        <div
          style={{
            background: `linear-gradient(90deg, ${C.orange}, ${C.pink})`,
            padding: "28px 70px",
            borderRadius: 999,
            fontFamily: ANTON,
            fontSize: 84,
            color: "#fff",
            letterSpacing: 3,
            boxShadow: `0 0 60px ${C.pink}88`,
          }}
        >
          SÍGUEME ▸
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1260,
          width: "100%",
          textAlign: "center",
          fontFamily: MONO,
          fontSize: 34,
          color: C.cream,
          letterSpacing: 4,
          opacity: interpolate(frame, [ctaAt + 10, ctaAt + 20], [0, 0.8], clamp),
        }}
      >
        más historias detrás de las canciones
      </div>
    </SceneWrap>
  );
};
