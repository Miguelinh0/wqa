import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ANTON,
  C,
  CINZEL,
  ChromaText,
  EASE_OUT,
  Flash,
  MARKER,
  MONO,
  MONOTON,
  MONTSERRAT,
  TYPE,
  clamp,
  hit,
  shake,
} from "../components/fx";
import { Bottle, Building, Candle, Gate, House, Nurse, Rain } from "../components/shapes";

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
  const inP = interpolate(frame, [0, 12], [0, 1], { ...clamp, easing: EASE_OUT });
  const outP = interpolate(frame, [duration - 8, duration], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const push = interpolate(frame, [0, duration], [1, 1.07]);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill
        style={{
          scale: String(push * interpolate(inP, [0, 1], [1.2, 1]) * interpolate(outP, [0, 1], [1, 1.3])),
          filter: `blur(${(1 - inP) * 20 + outP * 26}px)`,
          opacity: inP * (1 - outP * 0.85),
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cartel de año / lugar estilo máquina de escribir */
const Place: React.FC<{ children: React.ReactNode; delay?: number; top?: number }> = ({ children, delay = 4, top = 150 }) => {
  const frame = useCurrentFrame();
  const text = String(children);
  const n = Math.floor(interpolate(frame, [delay, delay + text.length * 1.4], [0, text.length], clamp));
  return (
    <div
      style={{
        position: "absolute",
        top,
        width: "100%",
        textAlign: "center",
        fontFamily: TYPE,
        fontSize: 50,
        color: C.cream,
        letterSpacing: 3,
        textShadow: "0 0 20px #000",
      }}
    >
      {text.slice(0, n)}
      <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>▌</span>
    </div>
  );
};

// =====================================================================
// 1. LA HUÉRFANA — Honora Kelley, Boston, el orfanato
// =====================================================================
export const HuerfanaScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const leave = Math.round(D * 0.55);
  const walk = interpolate(frame, [leave, D], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const sCard = useSp(4, 14);
  const lit = new Array(15).fill(false).map((_, i) => i === 7 || (i === 2 && frame % 40 < 30) || i === 11);
  return (
    <SceneWrap duration={D} bg="linear-gradient(180deg, #0b0f18, #050608)">
      <Place>BOSTON · 185_</Place>
      <Rain opacity={0.3} />
      <div style={{ position: "absolute", left: 90, top: 380 }}>
        <Building width={900} lit={lit} />
      </div>
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: CINZEL, fontWeight: 900, fontSize: 46, color: C.gold, letterSpacing: 6, opacity: 0.85 }}>
        ORFANATO
      </div>
      {/* niña junto a la puerta */}
      <div style={{ position: "absolute", left: 470, top: 1000, width: 60, height: 120 }}>
        <svg width={60} height={120} viewBox="0 0 60 120">
          <circle cx="30" cy="18" r="13" fill="#000" />
          <path d="M10 120 L18 40 Q30 30 42 40 L50 120 Z" fill="#000" />
        </svg>
      </div>
      {/* padre que se aleja */}
      <div
        style={{
          position: "absolute",
          left: 560 + walk * 600,
          top: 900 - walk * 60,
          scale: String(1 - walk * 0.5),
          opacity: interpolate(frame, [leave - 20, leave - 8], [0, 1], clamp) * (1 - walk),
        }}
      >
        <svg width={110} height={230} viewBox="0 0 60 120">
          <rect x="18" y="0" width="24" height="12" fill="#000" />
          <rect x="12" y="11" width="36" height="4" fill="#000" />
          <circle cx="30" cy="24" r="10" fill="#000" />
          <path d="M12 120 L16 40 Q30 32 44 40 L48 120 Z" fill="#000" />
        </svg>
      </div>
      {/* tarjeta de identidad */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 520,
          width: 800,
          padding: "26px 36px",
          background: "#efe2c4",
          boxShadow: "0 30px 80px rgba(0,0,0,0.8)",
          rotate: `${interpolate(sCard, [0, 1], [-14, -3])}deg`,
          opacity: interpolate(sCard, [0, 0.2], [0, 1], clamp) * interpolate(frame, [leave - 24, leave - 12], [1, 0], clamp),
          scale: String(interpolate(sCard, [0, 1], [1.4, 1])),
        }}
      >
        <div style={{ fontFamily: TYPE, fontSize: 32, color: "#5a4630" }}>NOMBRE:</div>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 74, color: C.ink, lineHeight: 1.1, whiteSpace: "nowrap" }}>Honora Kelley</div>
        <div style={{ fontFamily: TYPE, fontSize: 32, color: "#5a4630", marginTop: 8 }}>NACIDA EN BOSTON, MASS.</div>
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 2. EL NOMBRE — sirvienta de los Toppan: Honora → Jane Toppan
// =====================================================================
export const NombreScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const strikeAt = Math.round(D * 0.55);
  const strike = interpolate(frame, [strikeAt, strikeAt + 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const write = interpolate(frame, [strikeAt + 12, strikeAt + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const sDoc = useSp(2, 15);
  const stamp = useSp(Math.round(D * 0.25), 8, 0.5);
  return (
    <SceneWrap duration={D} bg="radial-gradient(circle at 50% 40%, #1c1714, #050608 75%)">
      <Place>LOWELL, MASSACHUSETTS</Place>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 300,
          width: 860,
          height: 960,
          background: "linear-gradient(180deg,#efe2c4,#dccaa2)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.8), inset 0 0 120px rgba(90,60,20,0.35)",
          padding: 60,
          boxSizing: "border-box",
          rotate: `${interpolate(sDoc, [0, 1], [10, 2])}deg`,
          translate: `0px ${interpolate(sDoc, [0, 1], [1300, 0])}px`,
        }}
      >
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 54, color: C.ink, textAlign: "center", letterSpacing: 3 }}>
          CONTRATO DE SERVIDUMBRE
        </div>
        <div style={{ height: 3, background: C.ink, margin: "20px 0 40px" }} />
        <div style={{ fontFamily: TYPE, fontSize: 38, color: "#3a2c1c", lineHeight: 1.5 }}>
          La menor queda al servicio de la familia <b>Toppan</b>.
        </div>
        <div style={{ fontFamily: TYPE, fontSize: 34, color: "#5a4630", marginTop: 50 }}>NOMBRE DE LA MENOR:</div>
        <div style={{ position: "relative", height: 110 }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 72, color: C.ink, whiteSpace: "nowrap" }}>Honora Kelley</div>
          <svg width={760} height={120} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M 0 52 L 700 46" stroke={C.pink} strokeWidth={14} strokeLinecap="round" strokeDasharray={760} strokeDashoffset={760 * (1 - strike)} />
          </svg>
        </div>
        <svg width={760} height={220} style={{ overflow: "visible" }}>
          <text x={10} y={170} fontFamily={MARKER} fontSize={112} fill="none" stroke={C.pink} strokeWidth={4} strokeDasharray={2200} strokeDashoffset={2200 * (1 - write)}>
            Jane Toppan
          </text>
          <text x={10} y={170} fontFamily={MARKER} fontSize={112} fill={C.pink} opacity={interpolate(write, [0.7, 1], [0, 1], clamp)}>
            Jane Toppan
          </text>
        </svg>
        {/* sello */}
        <div
          style={{
            position: "absolute",
            right: 50,
            bottom: 40,
            width: 190,
            height: 190,
            borderRadius: "50%",
            border: `8px solid ${C.pink}`,
            color: C.pink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: CINZEL,
            fontWeight: 900,
            fontSize: 34,
            rotate: "-18deg",
            opacity: interpolate(stamp, [0, 0.1], [0, 0.85], clamp),
            scale: String(interpolate(stamp, [0, 1], [2.5, 1])),
          }}
        >
          LOWELL
          <br />
          MASS.
        </div>
      </div>
      <Flash at={strikeAt} len={6} color={C.red} max={0.35} />
    </SceneWrap>
  );
};

// =====================================================================
// 3. JOLLY JANE — enfermera en Cambridge, todos la querían
// =====================================================================
export const EnfermeraScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const nick = Math.round(D * 0.5);
  const sNick = useSp(nick, 9, 0.6);
  return (
    <SceneWrap duration={D} bg="linear-gradient(180deg, #1a2228, #0a0d10)">
      <Place>CAMBRIDGE HOSPITAL</Place>
      {/* luz cálida */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${C.gold}33, transparent 55%)` }} />
      <div style={{ position: "absolute", left: 290, top: 300, filter: `drop-shadow(0 0 40px ${C.gold}88)`, scale: String(1 + Math.sin(frame * 0.08) * 0.01) }}>
        <Nurse size={500} color="#0b0c10" capColor="#fff" />
      </div>
      {/* sonrisas/estrellas alrededor */}
      {new Array(8).fill(0).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + frame * 0.02;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 + Math.cos(a) * 400 - 30,
              top: 720 + Math.sin(a) * 420 - 30,
              fontSize: 60,
              color: C.gold,
              opacity: interpolate(frame, [i * 3, i * 3 + 10], [0, 0.8], clamp),
            }}
          >
            ✦
          </div>
        );
      })}
      {/* el apodo */}
      <div
        style={{
          position: "absolute",
          top: 1100,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(sNick, [0, 0.15], [0, 1], clamp),
          scale: String(interpolate(sNick, [0, 1], [2.4, 1])),
          rotate: `${interpolate(sNick, [0, 1], [-8, -3])}deg`,
        }}
      >
        <span
          style={{
            display: "inline-block",
            background: C.cream,
            color: C.ink,
            padding: "10px 46px",
            fontFamily: CINZEL,
            fontWeight: 900,
            fontSize: 110,
            boxShadow: `0 0 60px ${C.gold}88`,
            borderRadius: 10,
          }}
        >
          “JOLLY JANE”
        </span>
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 4. EL VENENO — morfina a escondidas, el pulso se apaga
// =====================================================================
export const VenenoScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const turn = Math.round(D * 0.25);
  const dark = interpolate(frame, [turn, turn + 15], [0, 1], clamp);
  const sBottle = useSp(turn, 12);
  const flat = interpolate(frame, [Math.round(D * 0.45), D - 10], [0, 1], clamp);
  return (
    <SceneWrap duration={D} bg="#050608">
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.pink}${dark > 0.5 ? "66" : "22"}, transparent 65%)` }} />
      {/* la sonrisa que se rompe */}
      <div
        style={{
          position: "absolute",
          top: 220,
          width: "100%",
          textAlign: "center",
          fontFamily: CINZEL,
          fontWeight: 900,
          fontSize: 80,
          color: C.cream,
          opacity: 1 - dark,
        }}
      >
        detrás de la sonrisa…
      </div>
      {/* frasco */}
      <div
        style={{
          position: "absolute",
          left: 330,
          top: 230,
          opacity: interpolate(sBottle, [0, 0.2], [0, 1], clamp),
          scale: String(interpolate(sBottle, [0, 1], [0.4, 1])),
          rotate: `${interpolate(frame, [turn + 20, turn + 40], [0, 110], { ...clamp, easing: Easing.inOut(Easing.quad) })}deg`,
          transformOrigin: "50% 30%",
          filter: `drop-shadow(0 0 40px ${C.red}55)`,
        }}
      >
        <Bottle size={420} fill={interpolate(frame, [turn + 40, D], [0.8, 0.3], clamp)} />
      </div>
      {/* gotas */}
      {frame > turn + 40 &&
        new Array(6).fill(0).map((_, i) => {
          const t = ((frame - turn - 40 + i * 9) % 54) / 54;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 678,
                top: 470 + t * 500,
                width: 22,
                height: 32,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                background: "#6a2a10",
                opacity: 1 - t,
              }}
            />
          );
        })}
      {/* monitor de pulso */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <rect x={70} y={1000} width={940} height={300} rx={20} fill="#06120e" stroke="#1d3a30" strokeWidth={4} opacity={dark} />
        <polyline
          points={(() => {
            const pts: string[] = [];
            for (let x = 0; x <= 900; x += 6) {
              const beat = (x + frame * 8) % 220;
              const amp = (1 - flat) * interpolate(x, [0, 900], [1, 0.6]);
              let y = 0;
              if (beat > 90 && beat < 102) y = -110 * amp;
              else if (beat >= 102 && beat < 114) y = 80 * amp;
              pts.push(`${90 + x},${1150 + y}`);
            }
            return pts.join(" ");
          })()}
          fill="none"
          stroke={flat > 0.95 ? C.red : "#3ddc84"}
          strokeWidth={6}
          opacity={dark}
          style={{ filter: `drop-shadow(0 0 10px ${flat > 0.95 ? C.red : "#3ddc84"})` }}
        />
      </svg>
      <Flash at={turn} len={8} color={C.red} max={0.4} />
    </SceneWrap>
  );
};

// =====================================================================
// 5. LA FAMILIA DAVIS — Cape Cod, 1901: las luces se apagan una a una
// =====================================================================
export const DavisScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const outs = [0.45, 0.58, 0.7, 0.82].map((f) => Math.round(D * f));
  const lit = outs.map((at) => interpolate(frame, [at, at + 4], [1, 0], clamp) * (0.85 + Math.sin(frame * 0.7 + at) * 0.15));
  const names = ["LA MADRE", "EL PADRE", "UNA HIJA", "OTRA HIJA"];
  return (
    <SceneWrap duration={D} bg="linear-gradient(180deg, #0b1320, #050608)">
      <Place>1901 · CATAUMET, CAPE COD</Place>
      {/* luna */}
      <div style={{ position: "absolute", right: 120, top: 260, width: 170, height: 170, borderRadius: "50%", background: "#e9e4d4", boxShadow: "0 0 90px #e9e4d488" }} />
      <div style={{ position: "absolute", left: 140, top: 420 }}>
        <House width={800} lit={lit} />
      </div>
      {/* lápidas con nombres */}
      <div style={{ position: "absolute", top: 1110, left: 70, right: 70, display: "flex", justifyContent: "space-between" }}>
        {names.map((n, i) => {
          const s = interpolate(frame, [outs[i], outs[i] + 10], [0, 1], { ...clamp, easing: EASE_OUT });
          return (
            <div
              key={n}
              style={{
                width: 210,
                height: 170,
                borderRadius: "100px 100px 8px 8px",
                background: "linear-gradient(180deg,#5a5a66,#2a2a32)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontFamily: CINZEL,
                fontWeight: 900,
                fontSize: 30,
                color: "#d8d8e0",
                opacity: s,
                translate: `0px ${(1 - s) * 80}px`,
              }}
            >
              ✝<br />
              {n}
            </div>
          );
        })}
      </div>
    </SceneWrap>
  );
};

// =====================================================================
// 6. EL ARRESTO — periódico + confesión: 31… ¿100?
// =====================================================================
export const ArrestoScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const paper = spring({ frame: frame - 2, fps, config: { damping: 15, mass: 0.9 } });
  const conf = Math.round(D * 0.42);
  const hundred = Math.round(D * 0.72);
  const count = Math.round(interpolate(frame, [conf, conf + 30], [0, 31], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const sH = spring({ frame: frame - hundred, fps, config: { damping: 8 } });
  return (
    <SceneWrap duration={D} bg="radial-gradient(circle at 50% 40%, #1a1414, #050608 75%)">
      {/* periódico girando */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 200,
          width: 840,
          padding: "30px 40px",
          background: "#e8e0cc",
          boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
          rotate: `${interpolate(paper, [0, 1], [720, -4])}deg`,
          scale: String(interpolate(paper, [0, 1], [0.05, 1]) * interpolate(frame, [conf - 6, conf + 6], [1, 0.82], clamp)),
          translate: `0px ${interpolate(frame, [conf - 6, conf + 6], [0, -90], clamp)}px`,
        }}
      >
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 44, textAlign: "center", color: "#111", borderBottom: "4px double #111", paddingBottom: 8 }}>
          EDICIÓN EXTRA
        </div>
        <div style={{ fontFamily: TYPE, fontSize: 28, textAlign: "center", color: "#333", margin: "8px 0" }}>OCTUBRE DE 1901</div>
        <div style={{ fontFamily: ANTON, fontSize: 104, lineHeight: 1, textAlign: "center", color: "#111", marginTop: 10 }}>
          ARRESTAN A LA ENFERMERA
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
          <div style={{ width: 230, height: 230, background: "#2a2622", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
            <Nurse size={190} color="#0b0b0b" capColor="#bbb" />
          </div>
          <div style={{ flex: 1 }}>
            {new Array(7).fill(0).map((_, i) => (
              <div key={i} style={{ height: 14, background: "#9a9384", margin: "12px 0", width: `${100 - (i % 3) * 12}%` }} />
            ))}
          </div>
        </div>
      </div>
      {/* contador de confesión */}
      <div
        style={{
          position: "absolute",
          top: 930,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [conf, conf + 6], [0, 1], clamp),
        }}
      >
        <div style={{ fontFamily: MONO, fontSize: 38, color: C.cream, letterSpacing: 8 }}>CONFESIÓN</div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <ChromaText split={hit(frame, conf + 30, 12) * 20} style={{ fontFamily: ANTON, fontSize: 260, lineHeight: 1, color: C.orange, textShadow: `0 0 50px ${C.red}` }}>
            {count}
          </ChromaText>
          <div
            style={{
              fontFamily: MARKER,
              fontSize: 130,
              color: C.cream,
              rotate: "-10deg",
              opacity: interpolate(sH, [0, 0.2], [0, 0.95], clamp),
              scale: String(interpolate(sH, [0, 1], [3, 1])),
            }}
          >
            ¿100?
          </div>
        </div>
      </div>
      <Flash at={conf + 30} len={8} color={C.red} max={0.5} />
    </SceneWrap>
  );
};

// =====================================================================
// 7. EL ENCIERRO — rejas del manicomio de Taunton
// =====================================================================
export const EncierroScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const close = Math.round(D * 0.45);
  const g = interpolate(frame, [close, close + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const sYears = useSp(close + 18, 12);
  return (
    <SceneWrap duration={D} bg="linear-gradient(180deg, #10141a, #050608)">
      {/* ventana de la celda: Jane tras los barrotes, a la luz de la luna */}
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 300,
          width: 600,
          height: 680,
          borderRadius: "300px 300px 0 0",
          overflow: "hidden",
          background: "radial-gradient(circle at 50% 30%, #3a4a5e, #0d121a 75%)",
          border: "14px solid #22252e",
          boxShadow: "0 0 80px rgba(143,216,200,0.15), inset 0 0 80px #000",
        }}
      >
        <div style={{ position: "absolute", left: 360, top: 70, width: 110, height: 110, borderRadius: "50%", background: "#e9e4d4", boxShadow: "0 0 60px #e9e4d4" }} />
        <div
          style={{
            position: "absolute",
            left: 130,
            top: interpolate(frame, [0, D], [190, 170]),
            opacity: interpolate(frame, [4, 20], [0, 1], clamp),
          }}
        >
          <Nurse size={320} color="#020203" capColor="#9aa3ad" />
        </div>
        {new Array(6).fill(0).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 40 + i * 100, top: 0, bottom: 0, width: 18, background: "linear-gradient(90deg,#14161c,#3a3e4a,#14161c)" }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, height: 18, background: "linear-gradient(180deg,#14161c,#3a3e4a,#14161c)" }} />
      </div>
      {/* "DEMENTE" sello */}
      <div
        style={{
          position: "absolute",
          top: 880,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [8, 14], [0, 1], clamp) * (1 - g * 0.6),
        }}
      >
        <span style={{ display: "inline-block", border: `8px solid ${C.red}`, color: C.red, padding: "6px 40px", fontFamily: CINZEL, fontWeight: 900, fontSize: 90, rotate: "-8deg", scale: String(interpolate(frame, [8, 14], [2.2, 1], clamp)) }}>
          DEMENTE
        </span>
      </div>
      <div style={{ position: "absolute", inset: 0, translate: shake(frame, hit(frame, close + 14, 12) * 26, "gt") }}>
        <Gate progress={g} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 1080,
          width: "100%",
          textAlign: "center",
          opacity: sYears,
          translate: `0px ${(1 - sYears) * 60}px`,
        }}
      >
        <span style={{ display: "inline-block", background: "rgba(5,6,8,0.85)", padding: "16px 40px", fontFamily: ANTON, fontSize: 120, color: C.cream, letterSpacing: 4 }}>
          1902 — 1938
        </span>
      </div>
      <Place>TAUNTON · PSIQUIÁTRICO</Place>
      <Flash at={close + 14} len={6} max={0.3} />
    </SceneWrap>
  );
};

// =====================================================================
// 8. CIERRE — la canción de amor, el neón y el llamado a seguir
// =====================================================================
export const CierreScene: React.FC<P> = ({ duration: D }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = frame < 6 ? 0 : frame < 9 ? 1 : frame < 12 ? 0.2 : frame < 14 ? 1 : frame < 17 ? 0.3 : 1;
  const ctaAt = Math.round(D * 0.68);
  const sCta = spring({ frame: frame - ctaAt, fps, config: { damping: 9, mass: 0.6 } });
  const pulse = 1 + Math.sin((frame - ctaAt) * 0.25) * 0.04 * (frame > ctaAt + 15 ? 1 : 0);
  return (
    <SceneWrap duration={D}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.pink}${on > 0.5 ? "55" : "11"}, ${C.bg0} 65%)` }} />
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "repeating-linear-gradient(0deg, #000 0 4px, transparent 4px 70px), repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 140px)",
        }}
      />
<div style={{ position: "absolute", top: 520, width: "100%", textAlign: "center" }}>
        <div
          style={{
            fontFamily: MONOTON,
            fontSize: 250,
            color: on > 0.5 ? "#fff0f2" : "#4a2a3a",
            textShadow: on > 0.5 ? `0 0 10px #fff, 0 0 30px ${C.red}, 0 0 70px ${C.red}, 0 0 140px ${C.pink}` : "none",
            opacity: 0.4 + on * 0.6,
          }}
        >
          JANE!
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1050,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(sCta, [0, 0.2], [0, 1], clamp),
          scale: String(interpolate(sCta, [0, 1], [0.3, 1]) * pulse),
        }}
      >
        <div
          style={{
            background: `linear-gradient(90deg, ${C.red}, ${C.pink})`,
            padding: "26px 70px",
            borderRadius: 999,
            fontFamily: ANTON,
            fontSize: 84,
            color: "#fff",
            letterSpacing: 3,
            boxShadow: `0 0 60px ${C.red}88`,
          }}
        >
          SÍGUEME ▸
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1230,
          width: "100%",
          textAlign: "center",
          fontFamily: MONTSERRAT,
          fontWeight: 600,
          fontSize: 34,
          color: C.cream,
          letterSpacing: 3,
          opacity: interpolate(frame, [ctaAt + 10, ctaAt + 20], [0, 0.8], clamp),
        }}
      >
        más historias detrás de las canciones
      </div>
      <div style={{ position: "absolute", left: 80, top: 1120 }}>
        <div style={{ scale: "0.5", opacity: 0 }}>
          <Candle size={60} />
        </div>
      </div>
    </SceneWrap>
  );
};
