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
