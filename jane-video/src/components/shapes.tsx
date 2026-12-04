import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, MONO, ANTON, clamp } from "./fx";

/** Silueta de músico */
export const Person: React.FC<{
  color?: string;
  size?: number;
  pose?: "mic" | "drums" | "guitar";
}> = ({ color = "#000", size = 300, pose = "mic" }) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 100 160">
    <circle cx="50" cy="24" r="15" fill={color} />
    <path
      d="M22 160 L26 70 Q28 46 50 44 Q72 46 74 70 L78 160 Z"
      fill={color}
    />
    {pose === "mic" && (
      <>
        <path d="M70 62 L88 40" stroke={color} strokeWidth="8" strokeLinecap="round" />
        <rect x="84" y="28" width="9" height="16" rx="4" fill={color} />
        <line x1="88" y1="44" x2="88" y2="160" stroke={color} strokeWidth="3" />
      </>
    )}
    {pose === "guitar" && (
      <path d="M20 112 L86 66 L92 72 L28 120 Z" fill={color} />
    )}
    {pose === "drums" && (
      <>
        <path d="M30 70 L8 52" stroke={color} strokeWidth="7" strokeLinecap="round" />
        <path d="M70 70 L92 52" stroke={color} strokeWidth="7" strokeLinecap="round" />
      </>
    )}
  </svg>
);

/** X roja que se dibuja */
export const RedX: React.FC<{ progress: number; size?: number }> = ({
  progress,
  size = 300,
}) => {
  const p1 = interpolate(progress, [0, 0.5], [0, 1], clamp);
  const p2 = interpolate(progress, [0.5, 1], [0, 1], clamp);
  const L = 141;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <g style={{ filter: `drop-shadow(0 0 12px ${C.red})` }}>
        <line
          x1="5" y1="5" x2="95" y2="95"
          stroke={C.red} strokeWidth="11" strokeLinecap="round"
          strokeDasharray={L} strokeDashoffset={L * (1 - p1)}
        />
        <line
          x1="95" y1="5" x2="5" y2="95"
          stroke={C.red} strokeWidth="11" strokeLinecap="round"
          strokeDasharray={L} strokeDashoffset={L * (1 - p2)}
        />
      </g>
    </svg>
  );
};

/** Disco de vinilo que gira */
export const Vinyl: React.FC<{
  size: number;
  rotation: number;
  label?: string;
  sub?: string;
  labelColor?: string;
}> = ({ size, rotation, label, sub, labelColor = C.orange }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      rotate: `${rotation}deg`,
      background:
        "repeating-radial-gradient(circle at center, #111 0px, #111 3px, #1c1c1c 4px, #0c0c0c 6px)",
      boxShadow: "0 30px 80px rgba(0,0,0,0.7), inset 0 0 0 4px #222",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background:
          "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.12) 30deg, transparent 60deg, transparent 180deg, rgba(255,255,255,0.1) 210deg, transparent 240deg)",
      }}
    />
    <div
      style={{
        width: size * 0.38,
        height: size * 0.38,
        borderRadius: "50%",
        background: labelColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 10,
        boxSizing: "border-box",
        color: "#1a0b2e",
      }}
    >
      {label && (
        <div style={{ fontFamily: ANTON, fontSize: size * 0.042, lineHeight: 1.05 }}>
          {label}
        </div>
      )}
      {sub && (
        <div style={{ fontFamily: MONO, fontSize: size * 0.03, marginTop: 6 }}>
          {sub}
        </div>
      )}
      <div
        style={{
          width: size * 0.03,
          height: size * 0.03,
          borderRadius: "50%",
          background: "#000",
          marginTop: 6,
        }}
      />
    </div>
  </div>
);

/** Carrete de cinta */
export const Reel: React.FC<{ size: number; rotation: number }> = ({ size, rotation }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ rotate: `${rotation}deg` }}>
    <circle cx="50" cy="50" r="48" fill="#2a2030" stroke="#8a7a90" strokeWidth="2" />
    <circle cx="50" cy="50" r="34" fill="#3b2a1a" />
    {[0, 120, 240].map((a) => (
      <circle
        key={a}
        cx={50 + Math.cos((a * Math.PI) / 180) * 20}
        cy={50 + Math.sin((a * Math.PI) / 180) * 20}
        r="9"
        fill="#120a16"
      />
    ))}
    <circle cx="50" cy="50" r="6" fill="#ccc" />
  </svg>
);

/** Teléfono de disco antiguo */
export const RotaryPhone: React.FC<{ size: number; lift: number }> = ({ size, lift }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="ph" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ff4d6d" />
          <stop offset="1" stopColor="#a3122e" />
        </linearGradient>
      </defs>
      {/* base */}
      <path d="M30 180 Q30 110 100 105 Q170 110 170 180 Z" fill="url(#ph)" />
      <circle cx="100" cy="148" r="30" fill="#f5e6d0" />
      {new Array(10).fill(0).map((_, i) => {
        const a = (i / 10) * Math.PI * 1.6 + Math.PI * 0.7;
        return (
          <circle
            key={i}
            cx={100 + Math.cos(a) * 21}
            cy={148 + Math.sin(a) * 21}
            r="4.2"
            fill="#a3122e"
          />
        );
      })}
      {/* auricular */}
      <g
        style={{
          translate: `0px ${-lift * 60}px`,
          rotate: `${lift * -18 + Math.sin(frame * 1.7) * (1 - lift) * 2}deg`,
          transformOrigin: "100px 90px",
        }}
      >
        <path
          d="M28 92 Q20 70 40 66 L160 66 Q180 70 172 92 L150 98 Q146 84 130 84 L70 84 Q54 84 50 98 Z"
          fill="url(#ph)"
        />
      </g>
    </svg>
  );
};

/** Tarjeta con nombre */
export const NameCard: React.FC<{
  name: string;
  role: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ name, role, color = C.orange, style }) => (
  <div
    style={{
      background: "rgba(10,5,18,0.82)",
      border: `3px solid ${color}`,
      borderRadius: 18,
      padding: "22px 34px",
      boxShadow: `0 0 50px ${color}55, 0 20px 60px rgba(0,0,0,0.6)`,
      ...style,
    }}
  >
    <div style={{ fontFamily: MONO, fontSize: 30, color, letterSpacing: 3, textTransform: "uppercase" }}>
      {role}
    </div>
    <div style={{ fontFamily: ANTON, fontSize: 82, color: C.cream, lineHeight: 1.05, textTransform: "uppercase" }}>
      {name}
    </div>
  </div>
);

// =====================================================================
//  Formas góticas para la historia de Jane Toppan
// =====================================================================

/** Silueta de enfermera victoriana con cofia */
export const Nurse: React.FC<{ size?: number; color?: string; capColor?: string }> = ({
  size = 400,
  color = "#000",
  capColor = "#f3e6cc",
}) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 100 160">
    {/* falda larga */}
    <path d="M18 160 Q24 98 34 70 Q40 52 50 52 Q60 52 66 70 Q76 98 82 160 Z" fill={color} />
    {/* delantal */}
    <path d="M40 74 L60 74 L64 150 L36 150 Z" fill={capColor} opacity={0.85} />
    {/* cuello y cabeza */}
    <circle cx="50" cy="34" r="13" fill={color} />
    <path d="M38 30 Q36 44 44 47 L56 47 Q64 44 62 30 Z" fill={color} />
    {/* cofia */}
    <path d="M36 25 Q50 10 64 25 L62 29 Q50 22 38 29 Z" fill={capColor} />
    <rect x="47.5" y="15" width="5" height="9" fill="#a3122e" />
    <rect x="45.5" y="17" width="9" height="4" fill="#a3122e" />
  </svg>
);

/** Frasco de medicina antiguo */
export const Bottle: React.FC<{ size?: number; label?: string; fill?: number }> = ({
  size = 360,
  label = "MORPHINE",
  fill = 0.7,
}) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 100 150">
    <defs>
      <linearGradient id="glass" x1="0" x2="1">
        <stop offset="0" stopColor="#4b2a12" stopOpacity="0.95" />
        <stop offset="0.4" stopColor="#8a5a2a" stopOpacity="0.85" />
        <stop offset="1" stopColor="#3a1f0c" stopOpacity="0.95" />
      </linearGradient>
      <clipPath id="body">
        <path d="M22 40 Q22 34 30 32 L38 30 L38 14 L62 14 L62 30 L70 32 Q78 34 78 40 L78 140 Q78 146 72 146 L28 146 Q22 146 22 140 Z" />
      </clipPath>
    </defs>
    <rect x="36" y="2" width="28" height="14" rx="3" fill="#2a1a10" />
    <g clipPath="url(#body)">
      <rect x="0" y="0" width="100" height="150" fill="url(#glass)" />
      <rect x="0" y={146 - 110 * fill} width="100" height="150" fill="#2a0d06" opacity={0.6} />
      <rect x="28" y="36" width="6" height="104" fill="#fff" opacity={0.18} />
    </g>
    <rect x="28" y="64" width="44" height="52" fill="#efe2c4" />
    <text x="50" y="80" textAnchor="middle" fontSize="7.5" fontFamily="serif" fontWeight="bold" fill="#1d1a2b">
      {label}
    </text>
    {/* calavera */}
    <circle cx="50" cy="96" r="8" fill="#1d1a2b" />
    <rect x="45" y="101" width="10" height="6" fill="#1d1a2b" />
    <circle cx="47" cy="95" r="2.2" fill="#efe2c4" />
    <circle cx="53" cy="95" r="2.2" fill="#efe2c4" />
    <line x1="38" y1="110" x2="62" y2="116" stroke="#1d1a2b" strokeWidth="2.5" />
    <line x1="62" y1="110" x2="38" y2="116" stroke="#1d1a2b" strokeWidth="2.5" />
  </svg>
);

/** Edificio victoriano (orfanato / hospital) con ventanas */
export const Building: React.FC<{ width?: number; lit?: boolean[]; color?: string; windowColor?: string }> = ({
  width = 900,
  lit = [],
  color = "#0b0b10",
  windowColor = "#e8b04a",
}) => {
  const cols = 5;
  const rows = 3;
  return (
    <svg width={width} height={width * 0.9} viewBox="0 0 200 180">
      <path d="M10 180 L10 70 L40 70 L40 50 L100 14 L160 50 L160 70 L190 70 L190 180 Z" fill={color} />
      <rect x="92" y="0" width="16" height="30" fill={color} />
      <circle cx="100" cy="52" r="9" fill="#111" stroke="#333" />
      {new Array(rows * cols).fill(0).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = 24 + c * 34;
        const y = 82 + r * 30;
        return (
          <g key={i}>
            <rect x={x} y={y} width="14" height="20" rx="7" fill={lit[i] ? windowColor : "#16161d"} />
            {lit[i] && <rect x={x - 6} y={y - 6} width="26" height="32" rx="12" fill={windowColor} opacity="0.25" />}
          </g>
        );
      })}
      <rect x="88" y="150" width="24" height="30" rx="10" fill="#1a1010" />
    </svg>
  );
};

/** Casa de campo con 4 ventanas (familia Davis) */
export const House: React.FC<{ width?: number; lit: number[] }> = ({ width = 800, lit }) => (
  <svg width={width} height={width * 0.85} viewBox="0 0 200 170">
    <path d="M20 170 L20 80 L100 22 L180 80 L180 170 Z" fill="#0a0b0f" />
    <rect x="140" y="30" width="16" height="40" fill="#0a0b0f" />
    {[
      [42, 92],
      [126, 92],
      [42, 128],
      [126, 128],
    ].map(([x, y], i) => (
      <g key={i}>
        <rect x={x - 6} y={y - 6} width={44} height={36} fill="#e8b04a" opacity={0.22 * lit[i]} rx={6} />
        <rect x={x} y={y} width={32} height={24} fill={lit[i] > 0.05 ? "#e8b04a" : "#14151b"} opacity={0.25 + 0.75 * lit[i]} />
        <line x1={x + 16} y1={y} x2={x + 16} y2={y + 24} stroke="#0a0b0f" strokeWidth="2.5" />
        <line x1={x} y1={y + 12} x2={x + 32} y2={y + 12} stroke="#0a0b0f" strokeWidth="2.5" />
      </g>
    ))}
    <rect x="88" y="130" width="24" height="40" fill="#1a1010" />
  </svg>
);

/** Reja de hierro (manicomio) — progress 0 = abierta, 1 = cerrada */
export const Gate: React.FC<{ progress: number; width?: number }> = ({ progress, width = 1080 }) => {
  const half = width / 2;
  const bars = (side: 1 | -1) => (
    <div
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        width: half,
        left: side === -1 ? 0 : half,
        translate: `${side * (1 - progress) * half}px 0px`,
      }}
    >
      <svg width={half} height={1920} viewBox={`0 0 ${half} 1920`}>
        {new Array(7).fill(0).map((_, i) => {
          const x = 30 + i * (half / 7);
          return (
            <g key={i}>
              <rect x={x} y={180} width={16} height={1740} fill="#16161c" stroke="#3a3a46" />
              <path d={`M ${x - 14} 200 L ${x + 8} 130 L ${x + 30} 200 Z`} fill="#16161c" stroke="#3a3a46" />
            </g>
          );
        })}
        <rect x={0} y={420} width={half} height={22} fill="#1c1c24" />
        <rect x={0} y={1500} width={half} height={22} fill="#1c1c24" />
      </svg>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {bars(-1)}
      {bars(1)}
    </div>
  );
};

/** Llama de vela */
export const Candle: React.FC<{ size?: number }> = ({ size = 120 }) => {
  const frame = useCurrentFrame();
  const flick = 1 + Math.sin(frame * 0.9) * 0.06 + Math.sin(frame * 2.3) * 0.04;
  return (
    <div style={{ position: "relative", width: size, height: size * 3 }}>
      <div
        style={{
          position: "absolute",
          left: -size * 2,
          top: -size * 1.6,
          width: size * 5,
          height: size * 5,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232,176,74,0.45), transparent 60%)",
          scale: String(flick),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: size * 0.32,
          top: 0,
          width: size * 0.36,
          height: size * 0.8,
          borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%",
          background: "radial-gradient(circle at 50% 75%, #fff, #ffd27a 45%, #ff7a1a 80%)",
          scale: `1 ${flick}`,
          transformOrigin: "50% 100%",
          filter: "blur(1px)",
        }}
      />
      <div style={{ position: "absolute", left: size * 0.2, top: size * 0.8, width: size * 0.6, height: size * 2.2, background: "linear-gradient(90deg,#d8cbb0,#f3e6cc,#c9b998)", borderRadius: 6 }} />
    </div>
  );
};

/** Lluvia */
export const Rain: React.FC<{ opacity?: number }> = ({ opacity = 0.35 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", opacity }}>
      {new Array(90).fill(0).map((_, i) => {
        const x = (i * 97) % 1120;
        const speed = 38 + (i % 5) * 6;
        const y = ((frame * speed + i * 211) % 2100) - 120;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 70} stroke="#9fb3c8" strokeWidth={2} />;
      })}
    </svg>
  );
};
