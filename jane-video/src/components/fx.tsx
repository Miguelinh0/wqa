import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadMonoton } from "@remotion/google-fonts/Monoton";
import { loadFont as loadMono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadTypewriter } from "@remotion/google-fonts/SpecialElite";

export const ANTON = loadAnton("normal", { weights: ["400"], subsets: ["latin"] })
  .fontFamily;
export const MONTSERRAT = loadMontserrat("normal", {
  weights: ["600", "800", "900"],
  subsets: ["latin"],
}).fontFamily;
export const MARKER = loadMarker("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
export const MONOTON = loadMonoton("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
export const MONO = loadMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
}).fontFamily;

export const CINZEL = loadCinzel("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily;
export const TYPE = loadTypewriter("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const C = {
  bg0: "#050608",
  bg1: "#1a1418",
  orange: "#ff4040", // acento principal: rojo sangre
  pink: "#a3122e", // carmesí
  cyan: "#8fd8c8", // verde fantasma
  cream: "#f3e6cc", // pergamino
  red: "#ff2b2b",
  gold: "#e8b04a", // luz de vela
  ink: "#1d1a2b",
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

export const useSpring = (delay = 0, damping = 14, mass = 0.8) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass } });
};

/** Pequeño temblor de cámara determinista */
export const shake = (frame: number, intensity: number, seed = "s") => {
  if (intensity <= 0.001) return "0px 0px";
  const x = (random(`${seed}x${frame}`) - 0.5) * 2 * intensity;
  const y = (random(`${seed}y${frame}`) - 0.5) * 2 * intensity;
  return `${x}px ${y}px`;
};

/** Golpe que decae: 1 en el frame `at` y baja a 0 en `len` frames */
export const hit = (frame: number, at: number, len = 10) =>
  interpolate(frame, [at, at + len], [1, 0], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  }) * (frame >= at ? 1 : 0);

// ------------------------------------------------------------
// Fondo de estrellas con "warp" (velocidad variable)
// ------------------------------------------------------------
const STARS = new Array(260).fill(0).map((_, i) => ({
  x: random(`sx${i}`) * 2 - 1,
  y: random(`sy${i}`) * 2 - 1,
  z: random(`sz${i}`),
  hue: random(`sh${i}`),
}));

export const Starfield: React.FC<{
  travel: number; // distancia recorrida (crece con el tiempo)
  streak?: number; // largo de la estela (0 = puntos)
  opacity?: number;
  tint?: string;
}> = ({ travel, streak = 0, opacity = 1, tint }) => {
  const { width, height } = useVideoConfig();
  const cx = width / 2;
  const cy = height / 2;
  const project = (x: number, y: number, z: number) => ({
    px: cx + (x / z) * width * 0.5,
    py: cy + (y / z) * width * 0.5,
  });
  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", opacity }}
    >
      {STARS.map((s, i) => {
        const z = 0.05 + ((((s.z - travel) % 1) + 1) % 1) * 0.95;
        const a = project(s.x, s.y, z);
        const b = project(s.x, s.y, z + streak);
        const bright = interpolate(z, [0.05, 1], [1, 0.15]);
        const color =
          tint ?? (s.hue < 0.15 ? C.orange : s.hue < 0.3 ? C.cyan : "#ffffff");
        return streak > 0.002 ? (
          <line
            key={i}
            x1={a.px}
            y1={a.py}
            x2={b.px}
            y2={b.py}
            stroke={color}
            strokeOpacity={bright}
            strokeWidth={interpolate(z, [0.05, 1], [5, 0.6])}
            strokeLinecap="round"
          />
        ) : (
          <circle
            key={i}
            cx={a.px}
            cy={a.py}
            r={interpolate(z, [0.05, 1], [3.6, 0.6])}
            fill={color}
            opacity={bright}
          />
        );
      })}
    </svg>
  );
};

// ------------------------------------------------------------
// Grano de película + viñeta + scanlines
// ------------------------------------------------------------
export const FilmLook: React.FC<{ grain?: number }> = ({ grain = 0.09 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", opacity: grain, mixBlendMode: "overlay" }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            seed={frame % 30}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 2px, transparent 4px)",
          opacity: 0.35,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.85) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Flash blanco/color que decae */
export const Flash: React.FC<{ at: number; len?: number; color?: string; max?: number }> = ({
  at,
  len = 8,
  color = "#fff",
  max = 0.9,
}) => {
  const frame = useCurrentFrame();
  const o = hit(frame, at, len) * max;
  if (o <= 0) return null;
  return (
    <AbsoluteFill
      style={{ backgroundColor: color, opacity: o, mixBlendMode: "screen" }}
    />
  );
};

/** Texto con aberración cromática (rojo/cian separados) */
export const ChromaText: React.FC<{
  children: React.ReactNode;
  split: number;
  style?: React.CSSProperties;
}> = ({ children, split, style }) => {
  return (
    <div style={{ position: "relative", ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          color: C.pink,
          translate: `${-split}px 0px`,
          mixBlendMode: "screen",
          opacity: split > 0.5 ? 0.9 : 0,
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          color: C.cyan,
          translate: `${split}px 0px`,
          mixBlendMode: "screen",
          opacity: split > 0.5 ? 0.9 : 0,
        }}
      >
        {children}
      </div>
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
};

/** Haz de luz de escenario */
export const Spotlight: React.FC<{
  x: number;
  angle?: number;
  color?: string;
  opacity?: number;
  width?: number;
}> = ({ x, angle = 0, color = "#fff6dd", opacity = 0.5, width = 520 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: -200,
        width,
        height: 2400,
        transformOrigin: "50% 0%",
        rotate: `${angle}deg`,
        background: `linear-gradient(180deg, ${color} 0%, transparent 85%)`,
        clipPath: "polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)",
        opacity,
        filter: "blur(18px)",
        mixBlendMode: "screen",
      }}
    />
  );
};

/** Cartel de "año / etiqueta" tipo cinta */
export const Tag: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, color = C.orange, style }) => (
  <div
    style={{
      display: "inline-block",
      padding: "10px 26px",
      background: color,
      color: "#120814",
      fontFamily: MONO,
      fontWeight: 700,
      fontSize: 40,
      letterSpacing: 4,
      textTransform: "uppercase",
      boxShadow: `0 0 40px ${color}88`,
      ...style,
    }}
  >
    {children}
  </div>
);
