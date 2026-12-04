import React from "react";
import { random } from "remotion";
import { ANTON, C } from "./fx";

/**
 * Letrero LED: letras hechas de puntos de luz que parpadean.
 * Las letras NO se mueven; solo cambia el brillo.
 */
export const LedSign: React.FC<{
  text: string;
  frame: number;
  fontSize?: number;
  color?: string;
  glow?: string;
  /** 0–1 brillo extra (por ejemplo, el bajo de la canción) */
  boost?: number;
  /** frame en que empieza a encenderse */
  startAt?: number;
}> = ({ text, frame, fontSize = 300, color = "#ffe3e3", glow = C.red, boost = 0, startAt = 0 }) => {
  const f = frame - startAt;
  const letters = text.split("");
  // parpadeo de encendido de todo el cartel
  const powerOn = f < 0 ? 0 : f < 4 ? 1 : f < 7 ? 0.1 : f < 9 ? 1 : f < 12 ? 0.15 : 1;
  // apagón breve y aleatorio de todo el letrero cada cierto tiempo
  const block = Math.floor(f / 3);
  const blackout = f > 20 && random(`blk${block}`) < 0.05 ? 0.25 : 1;

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: fontSize * 0.04 }}>
      {letters.map((l, i) => {
        // cada letra tiene su propio parpadeo de foco dañado
        const flick = f > 14 && random(`led${i}-${Math.floor(f / 2)}`) < 0.07 ? 0.2 : 1;
        const on = powerOn * blackout * flick;
        const bright = Math.min(1, 0.75 + boost * 0.25) * on;
        return (
          <div
            key={i}
            style={{
              position: "relative",
              filter: `drop-shadow(0 0 ${6 + 10 * bright}px ${glow}) drop-shadow(0 0 ${20 + 40 * bright}px ${glow})`,
            }}
          >
            {/* focos apagados de fondo */}
            <div
              style={{
                fontFamily: ANTON,
                fontSize,
                lineHeight: 1,
                color: "#3a1418",
                WebkitMaskImage: "radial-gradient(circle, #000 55%, transparent 60%)",
                WebkitMaskSize: `${fontSize * 0.055}px ${fontSize * 0.055}px`,
              }}
            >
              {l}
            </div>
            {/* focos encendidos */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                fontFamily: ANTON,
                fontSize,
                lineHeight: 1,
                color,
                opacity: bright,
                WebkitMaskImage: "radial-gradient(circle, #000 55%, transparent 60%)",
                WebkitMaskSize: `${fontSize * 0.055}px ${fontSize * 0.055}px`,
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};
